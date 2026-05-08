import { useEffect, useState } from "react";
import { Task } from "../utils/types";
import { saveTasks, loadTasks, clearAllStorage } from "../utils/storage";

export const useTaskManager = () => {
  const [task, setTask] = useState<string>("");
  const [storedTasks, setStoredTasks] = useState<Task[]>([]);

  // Load tasks from storage on mount
  useEffect(() => {
    const load = async () => {
      const tasks = await loadTasks();
      setStoredTasks(tasks);
    };
    load();
  }, []);

  // Add a new task
  const addTask = async () => {
    const newId =
      storedTasks.length > 0 ? storedTasks[storedTasks.length - 1].id + 1 : 1;

    const newTask: Task = {
      id: newId,
      text: task,
      completed: false,
    };

    const newTaskList = [...storedTasks, newTask];
    setStoredTasks(newTaskList);
    await saveTasks(newTaskList);
    setTask("");
  };

  // Toggle task completion
  const toggleTask = async (id: number) => {
    const updated = storedTasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    setStoredTasks(updated);
    await saveTasks(updated);
  };

  // Delete a single task
  const deleteTask = async (id: number) => {
    const updated = storedTasks.filter((t) => t.id !== id);
    setStoredTasks(updated);
    await saveTasks(updated);
  };

  // Mark all tasks as complete
  const completeAllTask = async () => {
    const updated = storedTasks.map((t) => ({ ...t, completed: true }));
    setStoredTasks(updated);
    await saveTasks(updated);
  };

  // Delete all completed tasks
  const deleteCompletedTasks = async () => {
    const updated = storedTasks.filter((t) => !t.completed);
    setStoredTasks(updated);
    await saveTasks(updated);
  };

  // Clear everything
  const clearAll = async () => {
    await clearAllStorage();
    setStoredTasks([]);
  };

  // Derived stats
  const totalTasks = storedTasks.length;
  const completedTasks = storedTasks.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return {
    task,
    setTask,
    storedTasks,
    addTask,
    toggleTask,
    deleteTask,
    completeAllTask,
    deleteCompletedTasks,
    clearAll,
    totalTasks,
    completedTasks,
    pendingTasks,
  };
};
