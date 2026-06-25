function updateCount() {
    let totalTasks = document.querySelectorAll("#taskList li").length;
    document.getElementById("taskCount").innerText = totalTasks;
}

function saveTasks() {
    localStorage.setItem("tasks", document.getElementById("taskList").innerHTML);
}

function loadTasks() {
    document.getElementById("taskList").innerHTML =
        localStorage.getItem("tasks") || "";
    updateCount();
}

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span onclick="toggleTask(this)">${taskText}</span>
        <button onclick="deleteTask(this)">Delete</button>
    `;

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";

    updateCount();
    saveTasks();
}

function deleteTask(button) {
    button.parentElement.remove();
    updateCount();
    saveTasks();
}

function toggleTask(task) {
    task.style.textDecoration =
        task.style.textDecoration === "line-through"
        ? "none"
        : "line-through";

    saveTasks();
}

loadTasks();
   