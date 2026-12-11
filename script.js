
const taskName = document.getElementById("taskName");
const taskTime = document.getElementById("taskTime");
const taskPriority = document.getElementById("taskPriority");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskFilter = document.getElementById("taskFilter");

let tasks = JSON.parse(localStorage.getItem("dailyFlowTasks"));

if (!tasks) {
    tasks = [
        { id: 1, name: "Complete project report", time: "10:00", priority: "High", completed: true },
        { id: 2, name: "Check team emails", time: "11:00", priority: "Medium", completed: true },
        { id: 3, name: "Attend team meeting", time: "12:30", priority: "High", completed: false },
        { id: 4, name: "Review application code", time: "14:00", priority: "Medium", completed: false },
        { id: 5, name: "Update documentation", time: "15:30", priority: "Low", completed: false },
        { id: 6, name: "Plan tomorrow's tasks", time: "17:00", priority: "Low", completed: false }
    ];
    saveTasks();
}

// Save tasks
function saveTasks() {
    localStorage.setItem("dailyFlowTasks", JSON.stringify(tasks));
}

// Add task
function addTask() {
    const name = taskName.value.trim();
    const time = taskTime.value;
    const priority = taskPriority.value;

    if (!name) {
        alert("Please enter a task name.");
        return;
    }

    tasks.push({
        id: Date.now(),
        name: name,
        time: time,
        priority: priority,
        completed: false
    });

    taskName.value = "";
    taskTime.value = "";

    saveTasks();
    renderTasks();
}

// Update statistics
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;

    document.getElementById("progressPercent").textContent =
        percentage + "%";

    document.getElementById("progressLabel").textContent =
        percentage + "% done";

    document.getElementById("progressCircle").style.background =
        `conic-gradient(#e7b849 ${percentage}%, #f5e9ca 0)`;
}

// Display tasks
function renderTasks() {
    taskList.innerHTML = "";

    const filter = taskFilter.value;

    const filteredTasks = tasks.filter(task => {
        if (filter === "completed") return task.completed;
        if (filter === "pending") return !task.completed;
        return true;
    });

    if (filteredTasks.length === 0) {
        taskList.innerHTML =
            '<p class="empty">No tasks found. Add a new task!</p>';
    }

    filteredTasks.forEach(task => {
        const item = document.createElement("div");

        item.className = "task-item" +
            (task.completed ? " done" : "");

        const info = document.createElement("div");
        info.className = "task-info";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        const details = document.createElement("div");

        const name = document.createElement("div");
        name.className = "task-name";
        name.textContent = task.name;

        const meta = document.createElement("div");
        meta.className = "task-meta";
        meta.textContent = task.time
            ? "Time: " + task.time
            : "Time not specified";

        details.appendChild(name);
        details.appendChild(meta);

        info.appendChild(checkbox);
        info.appendChild(details);

        const priority = document.createElement("span");
        priority.className = "priority " + task.priority;
        priority.textContent = task.priority;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
        });

        item.appendChild(info);
        item.appendChild(priority);
        item.appendChild(deleteBtn);

        taskList.appendChild(item);
    });

    updateStats();
}

// Event listeners
addTaskBtn.addEventListener("click", addTask);

taskName.addEventListener("keypress", event => {
    if (event.key === "Enter") {
        addTask();
    }
});

taskFilter.addEventListener("change", renderTasks);

// Initial display
renderTasks();
