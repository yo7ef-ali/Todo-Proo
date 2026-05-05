let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";
let isDark = false;

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    render();
}

function addTask() {
    let input = document.getElementById("taskInput");

    if (!input.value.trim()) return;

    tasks.push({
        id: Date.now(),
        text: input.value,
        done: false
    });

    input.value = "";
    save();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    save();
}

function toggleDone(id) {
    tasks = tasks.map(t =>
        t.id === id ? { ...t, done: !t.done } : t
    );
    save();
}

function editTask(id) {
    let newText = prompt("Edit task:");
    if (!newText) return;

    tasks = tasks.map(t =>
        t.id === id ? { ...t, text: newText } : t
    );
    save();
}

function setFilter(type) {
    filter = type;
    render();
}

function render() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    let filtered = tasks.filter(t => {
        if (filter === "active") return !t.done;
        if (filter === "done") return t.done;
        return true;
    });

    filtered.forEach(task => {
        list.innerHTML += `
            <li>
                <span class="${task.done ? 'done' : ''}" onclick="toggleDone(${task.id})">
                    ${task.text}
                </span>

                <div>
                    <button onclick="editTask(${task.id})">✏️</button>
                    <button onclick="deleteTask(${task.id})">X</button>
                </div>
            </li>
        `;
    });
}

function toggleTheme() {
    document.body.classList.toggle("dark");

    let btn = document.getElementById("themeBtn");
    isDark = !isDark;

    btn.innerHTML = isDark ? "☀️" : "🌙";
}

render();