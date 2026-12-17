import { create } from "zustand";

import { TUserProfile } from "@/types/User.type";

type ChatUserState = {
  chatUser: TUserProfile | null;
  setChatUser: (chatUser: TUserProfile | null) => void;
};

export const useChatUserStore = create<ChatUserState>()((set) => ({
  chatUser: null,
  setChatUser: (chatUser) => set({ chatUser }),
}));
