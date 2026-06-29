// Load tasks from Local Storage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display all tasks
function displayTasks() {

    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    // Empty message
    if (tasks.length === 0) {
        document.getElementById("emptyMessage").innerHTML =
            "🎉 No tasks available.<br>Add your first task!";
    }
    else {
        document.getElementById("emptyMessage").innerHTML = "";
    }

    // Task Statistics
    let completed = tasks.filter(task => task.completed).length;
    let pending = tasks.length - completed;

    document.getElementById("TaskStats").innerText =
        `Total: ${tasks.length} | Completed: ${completed} | Pending: ${pending}`;

    // Display Tasks
    tasks.forEach((task, index) => {

        let li = document.createElement("li");

        li.innerHTML = `
            <span onclick="toggleTask(${index})"
            class="${task.completed ? 'completed' : ''}">
                ${task.text}
            </span>

            <button onclick="deleteTask(${index})">🗑️</button>
        `;

        taskList.appendChild(li);

    });

    saveTasks();

}

// Add Task
function addTask() {

    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    input.value = "";
    input.focus();

    displayTasks();

}

// Delete Task
function deleteTask(index) {

    if (confirm("Do you want to delete this task?")) {

        tasks.splice(index, 1);

        displayTasks();

    }

}

// Toggle Complete
function toggleTask(index) {

    tasks[index].completed = !tasks[index].completed;

    displayTasks();

}

// Save to Local Storage
function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

// Date & Time
function updateDateTime() {

    const now = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    document.getElementById("dateTime").innerHTML =
        now.toLocaleDateString("en-IN", options)
        + "<br>" +
        now.toLocaleTimeString();

}

updateDateTime();
setInterval(updateDateTime, 1000);

// Theme Toggle
function toggleTheme() {

    document.body.classList.toggle("light-mode");

    let button = document.getElementById("themeBtn");

    if (document.body.classList.contains("light-mode")) {
        button.textContent = "🌙 Dark Mode";
    }
    else {
        button.textContent = "🌞 Light Mode";
    }

}

// Press Enter to Add Task
document.getElementById("taskInput").addEventListener("keypress", function (e) {

    if (e.key === "Enter") {
        addTask();
    }

});

// Load Tasks
displayTasks();