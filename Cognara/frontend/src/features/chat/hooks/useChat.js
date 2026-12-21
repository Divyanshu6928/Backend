import { useDispatch } from "react-redux";
import {
  sendMessage,
  getChats,
  getMessage,
  deleteChat,
} from "../services/chat.api.js";
import { initializeSocketConnection } from "../services/chat.socket.js";
import {
  setChats,
  setCurrentChatId,
  setChatMessages,
  addNewChat,
  addMessagesToChat,
  removeChat,
  setLoading,
  setError,
} from "../chat.slice.js";

export function useChat() {
  const dispatch = useDispatch();

  // Fetch chats and convert the backend array into an ID-keyed Redux object.
  async function handleGetChats() {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const data = await getChats();
      const chatsById = {};

      data.chats.forEach((chat) => {
        chatsById[chat._id] = {
          ...chat,
          messages: [],
        };
      });

      dispatch(setChats(chatsById));
      return data;
    } catch (err) {
      dispatch(
        setError(err.response?.data?.message || "Could not load chats.")
      );
      return null;
    } finally {
      dispatch(setLoading(false));
    }
  }

  // Fetch messages when the user opens a chat from the sidebar.
  async function handleOpenChat(chatId) {
    dispatch(setCurrentChatId(chatId));
    dispatch(setError(null));

    if (!chatId) return null;

    try {
      dispatch(setLoading(true));

      const data = await getMessage(chatId);
      dispatch(setChatMessages({ chatId, messages: data.messages }));

      return data;
    } catch (err) {
      dispatch(
        setError(err.response?.data?.message || "Could not load this chat.")
      );
      return null;
    } finally {
      dispatch(setLoading(false));
    }
  }

  // Send a message; the backend response differs for new and existing chats.
  async function handleSendMessage({ message, chatId }) {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const data = await sendMessage({ message, chatId });

      if (data.chat) {
        // A non-null chat means the backend created a new conversation.
        dispatch(addNewChat(data));
      } else {
        // A null chat means this response belongs to an existing conversation.
        dispatch(addMessagesToChat({ chatId, ...data }));
      }

      return data;
    } catch (err) {
      dispatch(
        setError(err.response?.data?.message || "Could not send message.")
      );
      return null;
    } finally {
      dispatch(setLoading(false));
    }
  }

  // Delete a chat through the backend and remove it from Redux on success.
  async function handleDeleteChat(chatId) {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      await deleteChat(chatId);
      dispatch(removeChat(chatId));

      return true;
    } catch (err) {
      dispatch(
        setError(err.response?.data?.message || "Could not delete chat.")
      );
      return false;
    } finally {
      dispatch(setLoading(false));
    }
  }

  return {
    initializeSocketConnection,
    handleGetChats,
    handleOpenChat,
    handleSendMessage,
    handleDeleteChat,
  };
}