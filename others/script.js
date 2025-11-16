const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoCountText = document.getElementById("todoCountText");
const todoContainer = document.getElementById("todoContainer");
const clearAllBtn = document.getElementById("clearAllBtn");

let todos = []; // initial data

addBtn.addEventListener("click", () => {
  const value = input.value; // Get value from todo input to value
  // condition
  if (value === "") {
    return alert("Please enter a todo");
  }

  todos.push(value);
  input.value = "";

  showTodos();
  showCount();
});

const showCount = () => {
  todoCountText.textContent = `You have ${todos.length} pending task`;
};

const showTodos = () => {
  todoContainer.innerHTML = "";

  todos.forEach((todo, index) => {
    const todoItem = document.createElement("div");
    todoItem.innerHTML = `
        <div class="flex items-center mt-5">
          <div class="bg-[#F3F1F4] w-60 rounded-l-sm">
            <p class="m-2 text-gray-600">${todo}</p>
          </div>
          <span
          
            data-index="${index}"
            class="deleteBtn material-symbols-outlined bg-red-600 p-[8px] rounded-r-sm border-none text-white hover:bg-red-700"
            >delete</span
          >
        </div>`;

    todoContainer.appendChild(todoItem);
  });
};

todoContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("deleteBtn")) {
    const index = event.target.getAttribute("data-index");
    todos.splice(index, 1); // delete
    showTodos();
    showCount();
  }
});

clearAllBtn.addEventListener("click", () => {
  todos = [];
  showTodos();
  showCount();
});

showTodos();
showCount();