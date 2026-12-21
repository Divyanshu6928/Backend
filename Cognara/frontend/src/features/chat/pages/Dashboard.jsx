import React, { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { useChat } from "../hooks/useChat";
import { setUser } from "../../auth/auth.slice.js";

const LIGHT_LOGO_URL =
  "https://ik.imagekit.io/ozdackfq4/Cognara%20Purple%20Ribbon%20Logo%20(1).png";

const DARK_LOGO_URL =
  "https://ik.imagekit.io/ozdackfq4/Cognara%20Purple%20Ribbon%20Logo%20(2).png";

const Dashboard = () => {
  const chat = useChat();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Composer, search, theme, and confirmation dialog are local UI state.
  const [chatInput, setChatInput] = useState("");
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);
  const [chatToDelete, setChatToDelete] = useState(null);

  // Read chat and logged-in user data from Redux.
  const chats = useSelector((state) => state.chat.chats);
  const currentChatId = useSelector((state) => state.chat.currentChatId);
  const loading = useSelector((state) => state.chat.loading);
  const error = useSelector((state) => state.chat.error);
  const user = useSelector((state) => state.auth.user);

  // Filter the chat list directly without useMemo.
  const chatList = Object.values(chats || {}).filter((item) =>
    (item.title || "").toLowerCase().includes(search.trim().toLowerCase())
  );

  const currentChat = currentChatId ? chats[currentChatId] : null;
  const logoUrl = dark ? DARK_LOGO_URL : LIGHT_LOGO_URL;

  // Load the user's chat list when the dashboard first appears.
  useEffect(() => {
    chat.initializeSocketConnection();
    chat.handleGetChats();

    // If your socket service provides a disconnect function, call it here.
    return () => {
      if (typeof chat.disconnectSocket === "function") {
        chat.disconnectSocket();
      }
    };
  }, []);

  // Submit a message to create a new chat or continue the selected chat.
  async function handleSubmitMessage(event) {
    event.preventDefault();

    const message = chatInput.trim();
    if (!message) return;

    const result = await chat.handleSendMessage({
      message,
      chatId: currentChatId,
    });

    // Keep the text in the composer if sending failed.
    if (result) {
      setChatInput("");
    }
  }

  // Clear the browser cookie and Redux user, then return to login.
  function handleLogout() {
    document.cookie = "token=; Max-Age=0; path=/";
    dispatch(setUser(null));
    navigate("/login");
  }

  // Delete the selected chat after confirmation.
  async function confirmDeleteChat() {
    if (!chatToDelete) return;

    await chat.handleDeleteChat(chatToDelete._id);
    setChatToDelete(null);
  }

  // Start a new conversation by clearing the selected chat ID.
  function handleNewChat() {
    setChatInput("");
    chat.handleOpenChat(null);
  }

  return (
    <main
      className={`flex h-screen overflow-hidden transition-colors ${
        dark ? "bg-[#111113] text-white" : "bg-[#f8f8f6] text-neutral-950"
      }`}
    >
      {/* Sidebar contains the brand, chat search, chat history, and account controls. */}
      <aside
        className={`hidden w-72 shrink-0 flex-col border-r p-5 md:flex ${
          dark ? "border-white/10 bg-[#151517]" : "border-neutral-200 bg-white"
        }`}
      >
        <img
          src={logoUrl}
          alt="Cognara"
          className="mb-8 h-9 w-auto self-start object-contain"
        />

        <button
          type="button"
          onClick={handleNewChat}
          className="mb-5 cursor-pointer cursor-pointer rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
        >
          + New chat
        </button>

        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search chats"
          aria-label="Search chats"
          className={`mb-6 rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-violet-500 ${
            dark
              ? "border-white/10 bg-white/[0.04] text-white placeholder:text-neutral-500"
              : "border-neutral-200 bg-neutral-50 text-neutral-900 placeholder:text-neutral-400"
          }`}
        />

        <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
          Recent chats
        </p>

        <nav className="space-y-1 overflow-y-auto">
          {chatList.map((item) => (
            <div key={item._id} className="group flex items-center gap-1">
              <button
                type="button"
                onClick={() => chat.handleOpenChat(item._id)}
                className={`min-w-0 cursor-pointer cursor-pointer flex-1 truncate rounded-xl px-3 py-2.5 text-left text-sm transition ${
                  currentChatId === item._id
                    ? dark
                      ? "bg-violet-500/15 text-violet-200"
                      : "bg-violet-50 text-violet-800"
                    : dark
                      ? "text-neutral-400 hover:bg-white/[0.05] hover:text-white"
                      : "text-neutral-600 hover:bg-neutral-100"
                }`}
              >
                {item.title || "New chat"}
              </button>

              <button
                type="button"
                onClick={() => setChatToDelete(item)}
                aria-label={`Delete ${item.title || "chat"}`}
                title="Delete chat"
                className="rounded-lg cursor-pointer cursor-pointer px-2 py-2 text-neutral-400 transition hover:bg-red-50 hover:text-red-600"
              >
                ×
              </button>
            </div>
          ))}

          {chatList.length === 0 && (
            <p className="px-2 py-2 text-sm text-neutral-400">No chats yet.</p>
          )}
        </nav>

        {/* Show the currently logged-in user's name and email here. */}
        <div
          className={`mt-auto border-t pt-4 ${
            dark ? "border-white/10" : "border-neutral-100"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-600 text-sm font-semibold text-white">
              {(user?.name || user?.username || "U").charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">
                {user?.name || user?.username || "User"}
              </p>
              <p className="truncate text-xs text-neutral-400">
                {user?.email || ""}
              </p>
            </div>

            {/* This icon clears the token cookie and Redux user state. */}
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Log out"
              title="Log out"
              className={`rounded-lg cursor-pointer cursor-pointer p-2 transition ${
                dark
                  ? "text-neutral-400 hover:bg-white/10 hover:text-white"
                  : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M10 17l5-5-5-5" />
                <path d="M15 12H3" />
                <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
              </svg>
            </button>
          </div>
        </div>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col">
        {/* Header contains the app name and the theme switch. */}
        <header
          className={`flex h-16 shrink-0 items-center justify-between border-b px-4 sm:px-7 ${
            dark ? "border-white/10" : "border-neutral-200"
          }`}
        >
          <span className="text-sm font-semibold">Cognara</span>

          <button
            type="button"
            onClick={() => setDark((value) => !value)}
            className={`rounded-xl cursor-pointer cursor-pointer border px-3 py-2 text-sm transition ${
              dark
                ? "border-white/10 text-neutral-300 hover:bg-white/10"
                : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
            }`}
          >
            {dark ? "Light theme" : "Dark theme"}
          </button>
        </header>

        <div className="flex-1 overflow-y-auto">
          {!currentChat ? (
            // Keep the welcome area minimal when no chat is selected.
            <div className="flex min-h-full flex-col items-center justify-center px-5 pb-12">
              <img
                src={logoUrl}
                alt="Cognara"
                className="mb-12 h-12 w-auto object-contain sm:mb-16 sm:h-14"
              />
              <h1 className="text-center text-4xl font-bold tracking-tight sm:text-6xl">
                What’s on your mind?
              </h1>
            </div>
          ) : (
            // Render the selected chat's messages from Redux.
            <div className="mx-auto max-w-3xl space-y-6 px-5 py-8 sm:px-8">
              {(currentChat.messages || []).map((item) => (
                <article
                  key={item._id}
                  className={`w-fit max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-7 sm:text-base ${
                    item.role === "user"
                      ? `ml-auto rounded-br-sm ${
                          dark
                            ? "bg-white/10 text-white"
                            : "bg-violet-100 text-neutral-900"
                        }`
                      : "mr-auto"
                  }`}
                >
                  {item.role === "user" ? (
                    <p className="whitespace-pre-wrap">{item.content}</p>
                  ) : (
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {item.content}
                    </ReactMarkdown>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>

        {/* The composer sends messages using the chat hook. */}
        <footer className="shrink-0 px-4 pb-5 sm:px-8 sm:pb-7">
          {error && (
            <p
              role="alert"
              className="mx-auto mb-3 max-w-3xl rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <form
            onSubmit={handleSubmitMessage}
            className={`mx-auto flex max-w-3xl items-end gap-3 rounded-2xl border p-3 transition focus-within:border-violet-500 ${
              dark
                ? "border-white/10 bg-[#19191c]"
                : "border-neutral-200 bg-white shadow-sm"
            }`}
          >
            <textarea
              value={chatInput}
              onChange={(event) => setChatInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }
              }}
              rows={2}
              placeholder="Ask anything…"
              aria-label="Message"
              className={`min-h-12 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-neutral-400 ${
                dark ? "text-white" : "text-neutral-900"
              }`}
            />

            <button
              type="submit"
              disabled={!chatInput.trim() || loading}
              className="rounded-xl cursor-pointer bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {loading ? "Sending…" : "Send"}
            </button>
          </form>
        </footer>
      </section>

      {/* Ask for confirmation before deleting a chat and all its messages. */}
      {chatToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setChatToDelete(null);
            }
          }}
        >
          <section
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-chat-title"
            className={`w-full max-w-sm rounded-2xl border p-6 shadow-xl ${
              dark
                ? "border-white/10 bg-[#19191c] text-white"
                : "border-neutral-200 bg-white text-neutral-900"
            }`}
          >
            <h2 id="delete-chat-title" className="text-lg font-semibold">
              Delete this chat?
            </h2>

            <p className="mt-2 text-sm text-neutral-500">
              “{chatToDelete.title || "Untitled chat"}” and its messages will be
              deleted.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setChatToDelete(null)}
                className={`rounded-xl px-4 py-2 cursor-pointer text-sm ${
                  dark
                    ? "text-neutral-300 hover:bg-white/10"
                    : "text-neutral-600 hover:bg-neutral-100"
                }`}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDeleteChat}
                disabled={loading}
                className="rounded-xl cursor-pointer bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Deleting…" : "Delete chat"}
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
};

export default Dashboard;