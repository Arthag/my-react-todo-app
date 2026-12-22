const TODOSTORAGEKEY = 'todo';

export const addTodo = (newItem) => {
    const storedTodos = getTodos();
    saveTodos([newItem,...storedTodos]);
}

export const saveTodos = (todoList = []) => {
    localStorage.setItem(TODOSTORAGEKEY, JSON.stringify(todoList));
}

export const saveTodo = (todo) => {
    const storedTodos = getTodos();
    const existing = storedTodos.find((item) => item.id === todo.id);

    if (existing) {
        saveTodos(storedTodos.map((item) => (item.id === todo.id ? todo : item)));
    } else {
        addTodo(todo);
    }
}

export const getTodos = () => {
    return JSON.parse(localStorage.getItem(TODOSTORAGEKEY)) || [];
}