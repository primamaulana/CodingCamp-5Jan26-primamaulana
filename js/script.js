const form = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const submitBtn = document.getElementById("submitBtn");

const list = document.getElementById("todoList");

const totalEl = document.getElementById("total");
const completedEl = document.getElementById("completed");
const pendingEl = document.getElementById("pending");
const progressEl = document.getElementById("progress");
const progressFill = document.getElementById("progressFill");

const filterButtons = document.querySelectorAll(".filter button");

let todos = [];
let filter = "all";
let editIndex = null;

/* SUBMIT */
form.addEventListener("submit", e => {
  e.preventDefault();

  const task = taskInput.value.trim();
  const date = dateInput.value;

  if (task === "") {
    alert("Task cannot be empty");
    return;
  }

  if (editIndex !== null) {
    todos[editIndex].task = task;
    todos[editIndex].date = date;
    editIndex = null;
    submitBtn.textContent = "+";
  } else {
    todos.push({
      task,
      date,
      completed: false
    });
  }

  taskInput.value = "";
  dateInput.value = "";
  render();
});

/* RENDER */
function render() {
  list.innerHTML = "";

  let filteredTodos = todos.filter(todo => {
    if (filter === "pending") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  filteredTodos.forEach((todo, index) => {
    list.innerHTML += `
      <tr>
        <td>${todo.task}</td>
        <td>${todo.date || "-"}</td>
        <td>
          <span class="status ${todo.completed ? "completed" : "pending"}">
            ${todo.completed ? "Completed" : "Pending"}
          </span>
        </td>
        <td class="actions">
          <button class="edit" onclick="editTodo(${index})">Edit</button>
          <button class="done" onclick="toggleTodo(${index})">✔</button>
          <button class="delete" onclick="deleteTodo(${index})">✖</button>
        </td>
      </tr>
    `;
  });

  updateStats();
}

/* ACTIONS */
function editTodo(index) {
  taskInput.value = todos[index].task;
  dateInput.value = todos[index].date;
  editIndex = index;
  submitBtn.textContent = "Save";
}

function toggleTodo(index) {
  todos[index].completed = !todos[index].completed;
  render();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  render();
}

/* STATS */
function updateStats() {
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;
  const pending = total - completed;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  totalEl.textContent = total;
  completedEl.textContent = completed;
  pendingEl.textContent = pending;
  progressEl.textContent = progress + "%";
  progressFill.style.width = progress + "%";
}

/* FILTER */
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filter = btn.dataset.filter;
    render();
  });
});
