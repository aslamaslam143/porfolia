function addTask() {
    const input = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");

    const task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.textContent = task;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.onclick = function () {
        li.remove();
    };

    li.appendChild(taskText);
    li.appendChild(deleteButton);

    taskList.appendChild(li);

    input.value = "";
}