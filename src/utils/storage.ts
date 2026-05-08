import AsyncStorage from "@react-native-async-storage/async-storage";
import { Task } from "./types";

const TASKS_KEY = "tasks";

export const saveTasks = async (tasks: Task[]): Promise<void> => {
  await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
};

export const loadTasks = async (): Promise<Task[]> => {
  const data = await AsyncStorage.getItem(TASKS_KEY);
  if (data != null) {
    return JSON.parse(data);
  }
  return [];
};

export const clearAllStorage = async (): Promise<void> => {
  await AsyncStorage.clear();
};
