// To-do list : corrigé
const input = document.querySelector("#task-input");
const addButton = document.querySelector("#add-btn");
const list = document.querySelector("#task-list");

function addTask() {
  const text = input.value.trim();
  if (text === "") {
    return;
  }

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = text;
  span.addEventListener("click", function () {
    span.classList.toggle("done");
  });

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Supprimer";
  deleteButton.addEventListener("click", function () {
    li.remove();
  });

  li.append(span, deleteButton);
  list.append(li);
  input.value = "";
}

addButton.addEventListener("click", addTask);
