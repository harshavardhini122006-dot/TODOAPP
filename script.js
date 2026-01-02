function goToTodo() {
    window.location.href = "todo.html";
}

const addBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const daySelect = document.getElementById("daySelect");

const lists = {
    yesterday: document.getElementById("yesterdayList"),
    today: document.getElementById("todayList"),
    tomorrow: document.getElementById("tomorrowList")
};

// Load tasks from localStorage
window.addEventListener("load", () => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    savedTasks.forEach(task => addTaskToDOM(task.text, task.day, task.completed));
});

// Function to add task to DOM
function addTaskToDOM(taskText, day, completed=false) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = completed;

    const span = document.createElement("span");
    span.textContent = taskText;
    if (completed) span.style.textDecoration = "line-through";

    checkbox.addEventListener("change", function () {
        span.style.textDecoration = checkbox.checked ? "line-through" : "none";
        saveTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.style.marginLeft = "8px";
    deleteBtn.style.border = "none";
    deleteBtn.style.background = "transparent";
    deleteBtn.style.cursor = "pointer";

    deleteBtn.addEventListener("click", function () {
        li.remove();
        saveTasks();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    lists[day].appendChild(li);
}

// Save all tasks to localStorage
function saveTasks() {
    const allTasks = [];
    Object.keys(lists).forEach(day => {
        const items = lists[day].querySelectorAll("li");
        items.forEach(li => {
            allTasks.push({
                text: li.querySelector("span").textContent,
                day: day,
                completed: li.querySelector("input").checked
            });
        });
    });
    localStorage.setItem("tasks", JSON.stringify(allTasks));
}

// Add new task
if (addBtn) {
    addBtn.addEventListener("click", function () {
        const taskText = taskInput.value.trim();
        const day = daySelect.value;

        if (taskText === "") {
            alert("Please enter a task");
            return;
        }

        addTaskToDOM(taskText, day);
        saveTasks();
        taskInput.value = "";
    });
}
