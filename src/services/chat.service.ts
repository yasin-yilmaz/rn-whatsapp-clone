import { child, push, ref } from "firebase/database";

import { db } from "@/lib/firebase";

export const createChat = async (loggedUserId: string, chatData: any) => {
  const newChatData = {
    ...chatData,
    createdBy: loggedUserId,
    updatedBy: loggedUserId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const dbRef = ref(db);
  const newChat = await push(child(dbRef, "chats"), newChatData);

  const chatusers = newChatData.users;

  for (let i = 0; i < chatusers.length; i++) {
    const userId = chatusers[i];
    await push(child(dbRef, `userChats/${userId}`), newChat.key);
  }

  return newChat.key;
};
