
const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const remainingTasks = document.getElementById("remainingTasks");
const today = document.getElementById("today");

let tasks = JSON.parse(localStorage.getItem("studySphereTasks")) || [];

// Show today's date
today.textContent = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
});

// Save tasks
function saveTasks() {
    localStorage.setItem("studySphereTasks", JSON.stringify(tasks));
}

// Update dashboard numbers
function updateStats() {
    const completed = tasks.filter(task => task.completed).length;

    totalTasks.textContent = tasks.length;
    completedTasks.textContent = completed;
    remainingTasks.textContent = tasks.length - completed;
}

// Display tasks
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const taskElement = document.createElement("div");
        taskElement.className = "task-item";

        if (task.completed) {
            taskElement.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "×";
        deleteButton.className = "delete-btn";
        deleteButton.title = "Delete task";

        deleteButton.addEventListener("click", () => {
            tasks = tasks.filter(item => item.id !== task.id);
            saveTasks();
            renderTasks();
        });

        taskElement.append(checkbox, taskText, deleteButton);
        taskList.appendChild(taskElement);
    });

    updateStats();
}

// Add a new task
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        taskInput.focus();
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
    renderTasks();
    taskInput.focus();
}

addTaskButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addTask();
    }
});

// Load saved tasks
renderTasks();  

// STUDY PLANNER

const subjectInput = document.getElementById("subjectInput");
const topicInput = document.getElementById("topicInput");
const studyDate = document.getElementById("studyDate");
const addSessionButton = document.getElementById("addSession");
const sessionList = document.getElementById("sessionList");

let sessions = JSON.parse(localStorage.getItem("studySphereSessions")) || [];

function saveSessions() {
    localStorage.setItem("studySphereSessions", JSON.stringify(sessions));
}

function renderSessions() {
    sessionList.innerHTML = "";

    sessions.forEach(session => {
        const item = document.createElement("div");
        item.className = "session-item";

        const details = document.createElement("div");

        const subject = document.createElement("strong");
        subject.textContent = session.subject;

        const topic = document.createElement("p");
        topic.textContent = session.topic;

        const date = document.createElement("p");
        date.textContent = "📅 " + session.date;

        details.append(subject, topic, date);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "×";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            sessions = sessions.filter(s => s.id !== session.id);
            saveSessions();
            renderSessions();
        });

        item.append(details, deleteButton);
        sessionList.appendChild(item);
    });
}

addSessionButton.addEventListener("click", () => {
    const subject = subjectInput.value.trim();
    const topic = topicInput.value.trim();
    const date = studyDate.value;

    if (!subject || !topic || !date) {
        alert("Please fill in all the fields!");
        return;
    }

    sessions.push({
        id: Date.now(),
        subject,
        topic,
        date
    });

    saveSessions();
    renderSessions();

    subjectInput.value = "";
    topicInput.value = "";
    studyDate.value = "";
});

renderSessions();


// MY NOTES

const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const saveNoteButton = document.getElementById("saveNote");
const notesList = document.getElementById("notesList");

let notes = JSON.parse(localStorage.getItem("studySphereNotes")) || [];

function saveNotes() {
    localStorage.setItem("studySphereNotes", JSON.stringify(notes));
}

function renderNotes() {
    notesList.innerHTML = "";

    notes.forEach(note => {
        const card = document.createElement("div");
        card.className = "note-card";

        const title = document.createElement("h3");
        title.textContent = note.title;

        const content = document.createElement("p");
        content.textContent = note.content;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            notes = notes.filter(n => n.id !== note.id);
            saveNotes();
            renderNotes();
        });

        card.append(title, content, deleteButton);
        notesList.appendChild(card);
    });
}

saveNoteButton.addEventListener("click", () => {
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    if (!title || !content) {
        alert("Please enter a title and note!");
        return;
    }

    notes.push({
        id: Date.now(),
        title,
        content
    });

    saveNotes();
    renderNotes();

    noteTitle.value = "";
    noteContent.value = "";
});

renderNotes();


// FOCUS TIMER

const hoursCard = document.getElementById("hoursCard");
const minutesCard = document.getElementById("minutesCard");
const secondsCard = document.getElementById("secondsCard");
const timerLabel = document.getElementById("timerLabel");
const startTimer = document.getElementById("startTimer");
const pauseTimer = document.getElementById("pauseTimer");
const resetTimer = document.getElementById("resetTimer");
const sessionCount = document.getElementById("sessionCount");
const modeButtons = document.querySelectorAll(".mode-btn");

let selectedTime = 1500;
let remainingTime = selectedTime;
let timerInterval = null;
let completedSessions = Number(
    localStorage.getItem("studySphereCompletedSessions") || 0
);

sessionCount.textContent = completedSessions;


function updateTimerDisplay() {
    const hours = Math.floor(remainingTime / 3600);
    const minutes = Math.floor((remainingTime % 3600) / 60);
    const seconds = remainingTime % 60;

    function updateCard(card, value) {
        const newValue = String(value).padStart(2, "0");

        if (card.textContent !== newValue) {
            card.textContent = newValue;

            card.classList.remove("flip");

            // Restart the animation
            void card.offsetWidth;

            card.classList.add("flip");
        }
    }

    updateCard(hoursCard, hours);
    updateCard(minutesCard, minutes);
    updateCard(secondsCard, seconds);
}


function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function selectMode(button) {
    stopTimer();

    modeButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    selectedTime = Number(button.dataset.time);
    remainingTime = selectedTime;

    timerLabel.textContent =
        selectedTime === 1500 ? "TIME TO FOCUS" :
        selectedTime === 300 ? "SHORT BREAK" : "LONG BREAK";

    updateTimerDisplay();
}

modeButtons.forEach(button => {
    button.addEventListener("click", () => selectMode(button));
});

startTimer.addEventListener("click", () => {
    if (timerInterval !== null || remainingTime <= 0) return;

    timerInterval = setInterval(() => {
        remainingTime--;
        updateTimerDisplay();

        if (remainingTime <= 0) {
            stopTimer();

            if (selectedTime === 1500) {
                completedSessions++;
                localStorage.setItem(
                    "studySphereCompletedSessions",
                    completedSessions
                );
                sessionCount.textContent = completedSessions;
            }

            timerLabel.textContent = "SESSION COMPLETE!";
            alert("Timer completed! Great work!");
        }
    }, 1000);
});

pauseTimer.addEventListener("click", stopTimer);

resetTimer.addEventListener("click", () => {
    stopTimer();
    remainingTime = selectedTime;
    updateTimerDisplay();
    timerLabel.textContent =
        selectedTime === 1500 ? "TIME TO FOCUS" :
        selectedTime === 300 ? "SHORT BREAK" : "LONG BREAK";
});

updateTimerDisplay();

// CUSTOM TIMER SETTINGS

const customHours = document.getElementById("customHours");
const customMinutes = document.getElementById("customMinutes");
const customSeconds = document.getElementById("customSeconds");
const applyCustomTimer = document.getElementById("applyCustomTimer");

applyCustomTimer.addEventListener("click", () => {
    const hours = Number(customHours.value);
    const minutes = Number(customMinutes.value);
    const seconds = Number(customSeconds.value);

    if (
        customHours.value === "" ||
        customMinutes.value === "" ||
        customSeconds.value === "" ||
        !Number.isInteger(hours) ||
        !Number.isInteger(minutes) ||
        !Number.isInteger(seconds) ||
        hours < 0 || hours > 99 ||
        minutes < 0 || minutes > 59 ||
        seconds < 0 || seconds > 59
    ) {
        alert("Enter valid hours, minutes and seconds!");
        return;
    }

    const totalSeconds =
        hours * 3600 + minutes * 60 + seconds;

    if (totalSeconds === 0) {
        alert("Please set a timer greater than zero!");
        return;
    }

    stopTimer();

    selectedTime = totalSeconds;
    remainingTime = totalSeconds;

    modeButtons.forEach(button => {
        button.classList.remove("active");
    });

    timerLabel.textContent = "CUSTOM TIMER";

    updateTimerDisplay();
});
