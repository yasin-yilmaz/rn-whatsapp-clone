import { createMMKV } from "react-native-mmkv";
import type { StateStorage } from "zustand/middleware";

export const storage = createMMKV({
  id: "app-storage",
});

export const zustandStorage: StateStorage = {
  setItem: (name, value) => {
    storage.set(name, value);
  },
  getItem: (name) => {
    return storage.getString(name) ?? null;
  },
  removeItem: (name) => {
    storage.remove(name);
  },
};

// Firebase Promise döndüren metotlar bekliyor, o yüzden async
export const firebaseStorage = {
  setItem: async (key: string, value: string) => {
    storage.set(key, value);
  },
  getItem: async (key: string) => {
    return storage.getString(key) ?? null;
  },
  removeItem: async (key: string) => {
    storage.remove(key);
  },
};
