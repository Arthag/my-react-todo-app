import { useState } from 'react';
import { addTodo } from '../storage/todoStorage';

const AddToDo = ({ setTodos }) => {
   const [newTodo, setNewTodo] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const value = form.elements.todo.value.trim();
    if (!value) return;
    if (!newTodo.trim()) return alert('Please enter a to-do item');
    const todoItem = { id: Date.now(), text: newTodo, completed: false };
     setTodos(prevTodos => [todoItem, ...prevTodos]);
     addTodo(todoItem);
     setNewTodo('');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex">
      <input
        type="text"
        name="todo"
        placeholder="Add a new to-do"
        value={newTodo}
        onChange={e => setNewTodo(e.target.value)}
        className="flex-1 border rounded px-2 py-1 mr-2"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add
      </button>
    </form>
  );
};

export default AddToDo;
