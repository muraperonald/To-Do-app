import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Trash2, Plus, LogOut, CheckCircle, Circle, Loader2 } from 'lucide-react';

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

export const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchTodos = useCallback(async () => {
    try {
      const response = await api.get('/todos');
      setTodos(response.data);
    } catch (error) {
      console.error('Failed to fetch todos', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    setActionLoading(true);
    try {
      const response = await api.post('/todos', { title: newTodo, completed: false });
      setTodos([...todos, response.data]);
      setNewTodo('');
    } catch (error) {
      console.error('Failed to add todo', error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleToggleTodo = async (id: number) => {
    try {
      const response = await api.put(`/todos/${id}`);
      setTodos(todos.map((t) => (t.id === id ? response.data : t)));
    } catch (error) {
      console.error('Failed to toggle todo', error);
    }
  };

  const handleDeleteTodo = async (id: number) => {
    try {
      await api.delete(`/todos/${id}`);
      setTodos(todos.filter((t) => t.id !== id));
    } catch (error) {
      console.error('Failed to delete todo', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-indigo-600 px-8 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white">My Tasks</h1>
            <p className="text-indigo-100 text-sm">{user?.email}</p>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>

        {/* Add Todo */}
        <form onSubmit={handleAddTodo} className="p-8 border-b">
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="What needs to be done?"
              className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
            />
            <button
              type="submit"
              disabled={actionLoading}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-semibold transition-all disabled:bg-indigo-400"
            >
              {actionLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Plus className="h-5 w-5" />}
              Add
            </button>
          </div>
        </form>

        {/* Todo List */}
        <div className="p-8">
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            </div>
          ) : todos.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg">No tasks yet. Start by adding one!</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {todos.map((todo) => (
                <li
                  key={todo.id}
                  className="todo-item group flex items-center justify-between bg-gray-50 p-4 rounded-xl border border-transparent hover:border-indigo-100 transition-all card-shadow"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <button
                      onClick={() => handleToggleTodo(todo.id)}
                      className="text-indigo-600 hover:text-indigo-700 transition-colors"
                    >
                      {todo.completed ? (
                        <CheckCircle className="h-6 w-6" />
                      ) : (
                        <Circle className="h-6 w-6" />
                      )}
                    </button>
                    <span
                      className={`text-lg transition-all ${
                        todo.completed ? 'text-gray-400 line-through' : 'text-gray-700'
                      }`}
                    >
                      {todo.title}
                    </span>
                  </div>
                  <button
                    onClick={() => handleDeleteTodo(todo.id)}
                    className="text-gray-400 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
