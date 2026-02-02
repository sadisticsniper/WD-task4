let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
    const text = document.getElementById("input-box").value;
    const date = document.getElementById("date-picker").value;
    const category = document.getElementById("category-picker").value;
    if (!text) return alert("Please enter a task!");

    const task = { id: Date.now(), text, date, category, completed: false };
    tasks.push(task);
    saveAndDisplay();
    document.getElementById("input-box").value = "";
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveAndDisplay();
}

function editTask(id) {
    const newText = prompt("Rename your task:");
    if (newText) {
        tasks = tasks.map(t => t.id === id ? { ...t, text: newText } : t);
        saveAndDisplay();
    }
}

function toggleTask(id) {
    tasks = tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t);
    saveAndDisplay();
}

function saveAndDisplay() {
    localStorage.setItem("tasks", JSON.stringify(tasks));

    const listContainer = document.getElementById("list-container");
    listContainer.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";
        li.innerHTML = `
            <div class="task-details" onclick="toggleTask(${task.id})">
                <strong>${task.text}</strong>
                <small>${task.date ? new Date(task.date).toLocaleDateString() : "No deadline"}</small>
            </div>
            <div>
                <button onclick="editTask(${task.id})">Edit</button>
                <button onclick="deleteTask(${task.id})" style="background: #ff5e5e;">Delete</button>
            </div>
        `;
        listContainer.appendChild(li);
    });
}

saveAndDisplay();