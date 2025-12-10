// Função chamada pelo botão "Adicionar"
function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") return;

    createTask(taskText);

    input.value = "";
    updateCounters();
}

// Criar item da lista
function createTask(text) {
    const li = document.createElement("li");
    li.classList.add("task-item");

    const span = document.createElement("span");
    span.textContent = text;

    const actions = document.createElement("div");
    actions.classList.add("actions");

    const finishBtn = document.createElement("button");
    finishBtn.classList.add("finish-btn");
    finishBtn.textContent = "✔";
    finishBtn.addEventListener("click", function () {
        li.classList.toggle("completed");
        updateCounters();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "✖";
    deleteBtn.addEventListener("click", function () {
        li.remove();
        updateCounters();
    });

    actions.appendChild(finishBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    document.getElementById("taskList").appendChild(li);
}

// Atualizar contadores
function updateCounters() {
    const total = document.querySelectorAll("#taskList li").length;
    const completed = document.querySelectorAll("#taskList li.completed").length;
    const pending = total - completed;

    document.getElementById("total-tasks").textContent = total;
    document.getElementById("completed-tasks").textContent = completed;
    document.getElementById("pending-tasks").textContent = pending;
}
