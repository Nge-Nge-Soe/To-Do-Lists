let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';

const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');
const taskCounter = document.getElementById('task-counter');
const currentDateEl = document.getElementById('current-date');
const filterBtns = document.querySelectorAll('.filter-btn');

document.addEventListener('DOMContentLoaded', () => {
    displayDate();
    renderTodos();
});


function displayDate() {
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    const today = new Date();
    currentDateEl.innerText = today.toLocaleDateString('en-US', options);
}

if (todoForm) {
    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const taskText = todoInput.value.trim();
        if (!taskText) return;

        const newTodo = {
            id: 'TODO-' + Date.now(),
            text: taskText,
            completed: false
        };

        todos.push(newTodo);
        saveAndRefresh();
        todoForm.reset();
    });
}

function renderTodos() {
    if (!todoList) return;
    todoList.innerHTML = '';

    const filteredTodos = todos.filter(todo => {
        if (currentFilter === 'pending') return !todo.completed;
        if (currentFilter === 'completed') return todo.completed;
        return true; // all
    });

    if (filteredTodos.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
    }

    filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `flex items-center justify-between p-4 rounded-2xl border transition duration-150 ${
            todo.completed 
            ? 'bg-slate-50/70 border-slate-100 text-slate-400 line-through' 
            : 'bg-white border-slate-200/60 shadow-sm hover:border-slate-300'
        }`;

        li.innerHTML = `
            <div class="flex items-center gap-3.5 flex-1 min-w-0 mr-2">
                <button onclick="toggleTodo('${todo.id}')" class="w-5.5 h-5.5 rounded-full border-2 flex items-center justify-center cursor-pointer transition shrink-0 ${
                    todo.completed 
                    ? 'bg-emerald-500 border-emerald-500 text-white' 
                    : 'border-slate-300 hover:border-blue-500'
                }">
                    ${todo.completed ? '<i class="fa-solid fa-check text-[10px]"></i>' : ''}
                </button>
                <span class="text-sm font-medium truncate">${todo.text}</span>
            </div>
            <button onclick="deleteTodo('${todo.id}')" class="text-slate-400 hover:text-red-500 w-8 h-8 rounded-xl hover:bg-red-50 transition cursor-pointer flex items-center justify-center shrink-0">
                <i class="fa-solid fa-trash-can text-sm"></i>
            </button>
        `;
        todoList.appendChild(li);
    });

    const pendingCount = todos.filter(todo => !todo.completed).length;
    taskCounter.innerText = `${pendingCount} Task${pendingCount !== 1 ? 's' : ''} Left`;
}

window.toggleTodo = function(id) {
    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, completed: !todo.completed };
        }
        return todo;
    });
    saveAndRefresh();
};

window.deleteTodo = function(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveAndRefresh();
};

window.clearAllCompleted = function() {
    const completedTasks = todos.filter(todo => todo.completed).length;
    if (completedTasks === 0) return;

    if (confirm("Are you sure you want to clear all completed tasks?")) {
        todos = todos.filter(todo => !todo.completed);
        saveAndRefresh();
    }
};

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(item => {
            item.classList.remove('bg-white', 'text-slate-900', 'shadow-sm');
            item.classList.add('hover:text-slate-900');
        });

        btn.classList.remove('hover:text-slate-900');
        btn.classList.add('bg-white', 'text-slate-900', 'shadow-sm');

        currentFilter = btn.getAttribute('data-filter');
        renderTodos();
    });
});

function saveAndRefresh() {
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
}