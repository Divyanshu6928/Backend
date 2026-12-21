import { createSlice } from "@reduxjs/toolkit";

const chatSlice = createSlice({
  name: "chat",

  // Keep the chat list and selected chat ID in Redux.
  initialState: {
    chats: {},
    currentChatId: null,
    loading: false,
    error: null,
  },

  reducers: {
    // Store backend chats in an object indexed by each chat's MongoDB ID.
    setChats: (state, action) => {
      state.chats = action.payload;
    },

    // Select a chat to show, or clear the selection for a new chat.
    setCurrentChatId: (state, action) => {
      state.currentChatId = action.payload;
    },

    // Store messages fetched for the selected chat.
    setChatMessages: (state, action) => {
      const { chatId, messages } = action.payload;

      if (state.chats[chatId]) {
        state.chats[chatId].messages = messages;
      }
    },

    // Add a newly created chat and the first user/AI message pair.
    addNewChat: (state, action) => {
      const { chat, userMessage, aiMessage } = action.payload;

      if (!chat?._id) return;

      state.chats[chat._id] = {
        ...chat,
        messages: [userMessage, aiMessage],
      };
      state.currentChatId = chat._id;
    },

    // Add the user/AI message pair to a chat that already exists.
    addMessagesToChat: (state, action) => {
      const { chatId, userMessage, aiMessage } = action.payload;
      const selectedChat = state.chats[chatId];

      if (!selectedChat) return;

      selectedChat.messages ??= [];
      selectedChat.messages.push(userMessage, aiMessage);
    },

    // Remove a deleted chat and clear the selection if it was open.
    removeChat: (state, action) => {
      const chatId = action.payload;
      delete state.chats[chatId];

      if (state.currentChatId === chatId) {
        state.currentChatId = null;
      }
    },

    // Track requests so the UI can show loading feedback.
    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    // Save request errors so the dashboard can display them.
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  setChats,
  setCurrentChatId,
  setChatMessages,
  addNewChat,
  addMessagesToChat,
  removeChat,
  setLoading,
  setError,
} = chatSlice.actions;

export default chatSlice.reducer;