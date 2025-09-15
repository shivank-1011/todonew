import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@todos";

export async function loadTodos() {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    throw new Error("Failed to load todos");
  }
}

export async function saveTodos(todos) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (e) {
    throw new Error("Failed to save todos");
  }
}

export function makeTodo(title, note = "") {
  const now = Date.now();
  return {
    id: Math.random().toString(36).substr(2, 9),
    title,
    note,
    completed: false,
    createdAt: now,
    updatedAt: now,
  };
}
