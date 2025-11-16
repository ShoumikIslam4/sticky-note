const addBtn = document.getElementById('addBtn');
const todoInput = document.getElementById('todoInput');
const todoContainer = document.getElementById('todoContainer');
const counter = document.getElementById('counter');

let todos = [];

addBtn.addEventListener('click',()=>{
    const value = todoInput.value;

    if (value === ''){
        return alert('Please enter a Note')
    };

    todos.push(value);
    todoInput.value = '';

    showTodos();
    showCount();
});

const showTodos = () =>{
    todoContainer.innerHTML = '';
    todos.forEach((todo, index) =>{
    const todoItem = document.createElement('div');
    todoItem.innerHTML = `<div id="listItems" class="w-full border border-gray-400 rounded-md flex items-center relative min-h-21 pl-4 max-h-24">
            <p id="todo">${todo}</p>
            <div class="absolute right-3 flex items-center gap-2 bottom-3">
                <input type="checkbox" name="" class="checkBox h-[18px] w-[18px] appearance-none rounded-md border border-gray-400 checked:bg-gray-100 checked:border-black
                        checked:before:content-['✔'] checked:before:text-white checked:before:text-sm checked:before:flex checked:before:items-center 
                        checked:before:justify-center cursor-pointer">

                <i date-index = "${index}" class=" deleteBtn fa-solid fa-trash cursor-pointer"></i>
            </div>
        </div>`;

        todoContainer.appendChild(todoItem);
});
};

todoContainer.addEventListener('click',(e)=>{

    if(e.target.classList.contains('deleteBtn')){
        const index = e.target.getAttribute('date-index');
        todos.splice(index, 1);

        showTodos();
        showCount();
    }
})

const showCount = ()=>{
    counter.innerHTML = `You have ${todos.length} pending tasks` 
}

clearAllBtn.addEventListener('click',()=>{
    todos =[];
    showTodos();
})

showTodos();
showCount();