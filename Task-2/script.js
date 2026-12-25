
// Get HTML elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const categoryInput = document.getElementById("category");
const dueDateInput = document.getElementById("dueDate");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const submitBtn = document.getElementById("submitBtn");

const totalTasks = document.getElementById("totalTasks");
const activeTasks = document.getElementById("activeTasks");
const completedTasks = document.getElementById("completedTasks");
const todayDate = document.getElementById("todayDate");

// Task array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";
let editTaskId = null;

// Display today's date
todayDate.textContent = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
});

// Save tasks in localStorage
function saveToLocalStorage() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks
function loadFromLocalStorage() {
    displayTasks();
}

// Create new task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = taskInput.value.trim();
    const category = categoryInput.value;
    const dueDate = dueDateInput.value;

    if (!title || !dueDate) {
        alert("Please enter task name and due date.");
        return;
    }

    if (editTaskId !== null) {
        const task = tasks.find(task => task.id === editTaskId);

        if (task) {
            task.title = title;
            task.category = category;
            task.dueDate = dueDate;
        }

        editTaskId = null;
        submitBtn.textContent = "Add Task";

    } else {
        const newTask = {
            id: Date.now(),
            title: title,
            category: category,
            dueDate: dueDate,
            completed: false
        };

        tasks.push(newTask);
    }

    saveToLocalStorage();
    displayTasks();
    taskForm.reset();
});

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    const searchText = searchInput.value.toLowerCase();

    filteredTasks = filteredTasks.filter(task =>
        task.title.toLowerCase().includes(searchText)
    );

    updateStats();

    if (filteredTasks.length === 0) {
        taskList.innerHTML =
            '<p class="empty-message">No tasks found. Add a new task!</p>';
        return;
    }

    filteredTasks.forEach(task => {
        const taskElement = document.createElement("div");

        taskElement.className = task.completed
            ? "task-item completed"
            : "task-item";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const details = document.createElement("p");
        details.textContent =
            `${task.category} | Due: ${task.dueDate}`;

        const info = document.createElement("div");
        info.className = "task-info";
        info.append(title, details);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeButton = document.createElement("button");
        completeButton.className = "complete-btn";
        completeButton.textContent = task.completed ? "Undo" : "Complete";
        completeButton.addEventListener("click", () => toggleComplete(task.id));

        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => editTask(task.id));

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteTask(task.id));

        actions.append(completeButton, editButton, deleteButton);
        taskElement.append(info, actions);

        taskList.appendChild(taskElement);
    });
}

// Update task counters
function updateStats() {
    totalTasks.textContent = tasks.length;

    activeTasks.textContent =
        tasks.filter(task => !task.completed).length;

    completedTasks.textContent =
        tasks.filter(task => task.completed).length;
}

// Complete or undo task
function toggleComplete(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    saveToLocalStorage();
    displayTasks();
}

// Edit task
function editTask(id) {
    const task = tasks.find(task => task.id === id);

    if (!task) return;

    taskInput.value = task.title;
    categoryInput.value = task.category;
    dueDateInput.value = task.dueDate;

    editTaskId = id;
    submitBtn.textContent = "Update Task";

    taskInput.focus();
}

// Delete task
function deleteTask(id) {
    const confirmDelete = confirm("Are you sure you want to delete this task?");

    if (!confirmDelete) return;

    tasks = tasks.filter(task => task.id !== id);

    saveToLocalStorage();
    displayTasks();
}

// Filter tasks
document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", function() {
        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");
        currentFilter = this.dataset.filter;

        displayTasks();
    });
});

// Search tasks
searchInput.addEventListener("input", displayTasks);

// Initial load
loadFromLocalStorage();
