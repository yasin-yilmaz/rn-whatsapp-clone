import { create } from "zustand";

const useChatStore = create((set, get) => ({
  chats: {},
  setChatsData: (data) =>
    set((state) => ({
      chats: data,
    })),
}));
