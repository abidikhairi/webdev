
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const empty = document.querySelector("#empty");
const progress = document.querySelector("#progress");
const clearDone = document.querySelector("#clear-done");
const filterButtons = document.querySelectorAll(".filter");

let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
  const saved = localStorage.getItem("study-tasks");
  return saved ? JSON.parse(saved) : [];
}

function saveTasks() {
  localStorage.setItem("study-tasks", JSON.stringify(tasks));
}

function visibleTasks() {
  if (currentFilter === "active") {
    return tasks.filter(function (task) {
      return !task.done;
    });
  }
  if (currentFilter === "done") {
    return tasks.filter(function (task) {
      return task.done;
    });
  }
  return tasks;
}


function render() {
  list.innerHTML = "";

  const shown = visibleTasks();

  shown.forEach(function (task) {
    const li = document.createElement("li");
    li.className = task.done ? "task done" : "task";

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = task.done;
    check.setAttribute("aria-label", "Toggle " + task.text);

    const label = document.createElement("span");
    label.className = "task-text";
    label.textContent = task.text;

    const remove = document.createElement("button");
    remove.className = "remove";
    remove.type = "button";
    remove.textContent = "Delete";
    remove.setAttribute("aria-label", "Delete " + task.text);

    check.addEventListener("change", function () {
      task.done = !task.done;
      saveTasks();
      render();
    });

    remove.addEventListener("click", function () {
      tasks = tasks.filter(function (other) {
        return other !== task;
      });
      saveTasks();
      render();
    });

    li.append(check, label, remove);
    list.append(li);
  });

  empty.hidden = shown.length !== 0;

  const done = tasks.filter(function (task) {
    return task.done;
  }).length;
  progress.textContent = done + " / " + tasks.length + " done";
}


form.addEventListener("submit", function (event) {
  event.preventDefault();

  const text = input.value.trim();
  if (text === "") {
    return;
  }

  tasks.push({ text: text, done: false });
  input.value = "";
  input.focus();
  saveTasks();
  render();
});

clearDone.addEventListener("click", function () {
  tasks = tasks.filter(function (task) {
    return !task.done;
  });
  saveTasks();
  render();
});

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentFilter = button.dataset.filter;

    filterButtons.forEach(function (other) {
      other.classList.remove("active");
    });
    button.classList.add("active");

    render();
  });
});

render();
