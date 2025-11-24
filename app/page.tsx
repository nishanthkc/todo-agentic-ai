"use client";

import { useState, useEffect } from "react";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

type Filter = "all" | "active" | "completed";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputText, setInputText] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  // Load todos from localStorage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos));
      } catch (error) {
        console.error("Failed to load todos from localStorage:", error);
      }
    }
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (inputText.trim() === "") return;
    const newTodo: Todo = {
      id: Date.now(),
      text: inputText.trim(),
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setInputText("");
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const startEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id: number) => {
    if (editText.trim() === "") {
      cancelEdit();
      return;
    }
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: editText.trim() } : todo
      )
    );
    setEditingId(null);
    setEditText("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === "Enter") {
      action();
    } else if (e.key === "Escape" && editingId !== null) {
      cancelEdit();
    }
  };

  const activeTodos = todos.filter((todo) => !todo.completed);
  const completedTodos = todos.filter((todo) => todo.completed);

  const activeCount = activeTodos.length;
  const completedCount = completedTodos.length;

  // Helper function to render a single todo item
  const renderTodoItem = (todo: Todo) => (
    <div
      key={todo.id}
      className="group flex items-center gap-3 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900"
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        className="h-5 w-5 cursor-pointer rounded border-zinc-300 text-black focus:ring-2 focus:ring-zinc-500 dark:border-zinc-600 dark:focus:ring-zinc-400"
      />
      {editingId === todo.id ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={(e) => handleKeyDown(e, () => saveEdit(todo.id))}
          onBlur={() => saveEdit(todo.id)}
          autoFocus
          className="flex-1 rounded border border-zinc-300 bg-white px-2 py-1 text-black focus:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-50 dark:focus:border-zinc-500 dark:focus:ring-zinc-500"
        />
      ) : (
        <>
          <span
            onDoubleClick={() => startEdit(todo)}
            className={`flex-1 cursor-pointer ${
              todo.completed
                ? "text-zinc-400 line-through dark:text-zinc-500"
                : "text-zinc-900 dark:text-zinc-50"
            }`}
          >
            {todo.text}
          </span>
          <button
            onClick={() => startEdit(todo)}
            className="hidden rounded px-2 py-1 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 group-hover:block dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            Edit
          </button>
        </>
      )}
      <button
        onClick={() => deleteTodo(todo.id)}
        className="rounded px-2 py-1 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-900/20 dark:hover:text-red-300"
      >
        Delete
      </button>
    </div>
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-2xl flex-col py-16 px-6 sm:px-12">
        <h1 className="mb-8 text-4xl font-bold text-black dark:text-zinc-50">
          Todo App
        </h1>

        {/* Add Todo Section */}
        <div className="mb-8 flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => handleKeyDown(e, addTodo)}
            placeholder="Add a new todo..."
            className="flex-1 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-black placeholder-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:placeholder-zinc-500 dark:focus:border-zinc-600 dark:focus:ring-zinc-600"
          />
          <button
            onClick={addTodo}
            className="rounded-lg bg-black px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-black dark:hover:bg-zinc-200"
          >
            Add
          </button>
        </div>

        {/* Filter Buttons */}
        <div className="mb-6 flex gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`rounded-lg px-4 py-2 font-medium transition-colors ${
              filter === "all"
                ? "bg-black text-white dark:bg-zinc-50 dark:text-black"
                : "bg-zinc-200 text-zinc-700 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
            }`}
          >
            All ({todos.length})
          </button>
          <button
            onClick={() => setFilter("active")}
            className={`rounded-lg px-4 py-2 font-medium transition-colors ${
              filter === "active"
                ? "bg-black text-white dark:bg-zinc-50 dark:text-black"
                : "bg-zinc-200 text-zinc-700 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
            }`}
          >
            Active ({activeCount})
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`rounded-lg px-4 py-2 font-medium transition-colors ${
              filter === "completed"
                ? "bg-black text-white dark:bg-zinc-50 dark:text-black"
                : "bg-zinc-200 text-zinc-700 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
            }`}
          >
            Completed ({completedCount})
          </button>
        </div>

        {/* Todo List */}
        <div className="space-y-6">
          {/* Active Todos Section */}
          {(filter === "all" || filter === "active") && (
            <div>
              {activeTodos.length > 0 && (
                <h2 className="mb-4 text-xl font-semibold text-black dark:text-zinc-50">
                  Active Tasks ({activeCount})
                </h2>
              )}
              {activeTodos.length === 0 && filter === "active" ? (
                <p className="py-8 text-center text-zinc-500 dark:text-zinc-400">
                  No active todos.
                </p>
              ) : (
                <div className="space-y-2">
                  {activeTodos.map((todo) => renderTodoItem(todo))}
                </div>
              )}
            </div>
          )}

          {/* Completed Todos Section */}
          {(filter === "all" || filter === "completed") && (
            <div>
              {completedTodos.length > 0 && (
                <h2 className="mb-4 text-xl font-semibold text-black dark:text-zinc-50">
                  Completed Tasks ({completedCount})
                </h2>
              )}
              {completedTodos.length === 0 && filter === "completed" ? (
                <p className="py-8 text-center text-zinc-500 dark:text-zinc-400">
                  No completed todos.
                </p>
              ) : (
                <div className="space-y-2">
                  {completedTodos.map((todo) => renderTodoItem(todo))}
                </div>
              )}
            </div>
          )}

          {/* Empty state when no todos at all */}
          {todos.length === 0 && filter === "all" && (
            <p className="py-8 text-center text-zinc-500 dark:text-zinc-400">
              No todos yet. Add one above!
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
