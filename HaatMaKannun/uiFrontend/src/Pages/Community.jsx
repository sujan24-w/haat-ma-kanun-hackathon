import React, { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import AuthModal from "../Components/AuthModal";
import api from "../utils/api"; // Axios instance

export default function Community() {
  const { user, logout } = useContext(AuthContext);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [commentInputs, setCommentInputs] = useState({});
  const [showAuth, setShowAuth] = useState(false);

  // Fetch messages on mount
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await api.get("/messages");
        setMessages(res.data);
      } catch (err) {
        console.error(err.response?.data || err);
        alert("Failed to load messages");
      }
    };
    fetchMessages();
  }, []);

  // Send new message
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return setShowAuth(true);
    if (!input.trim()) return;

    try {
      console.log("Sending message. User token:", user?.token);
      const res = await api.post("/messages", { content: input }, {
  headers: { Authorization: `Bearer ${user.token}` },
});
      setMessages([res.data, ...messages]); // show new message on top
      setInput("");
    } catch (err) {
      console.error(err.response?.data || err);
      alert(err.response?.data?.error || "Something went wrong");
    }
  };

  // Send comment
  const handleCommentSubmit = async (postId, e) => {
    e.preventDefault();
    if (!user) return setShowAuth(true);

    const comment = commentInputs[postId];
    if (!comment?.trim()) return;

    try {
      const res = await api.post(`/messages/${postId}/comments`, { content: comment });
      setMessages(messages.map(msg => msg._id === postId ? res.data : msg));
      setCommentInputs({ ...commentInputs, [postId]: "" });
    } catch (err) {
      console.error(err.response?.data || err);
      alert(err.response?.data?.error || "Failed to add comment");
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <header className="p-4 bg-white shadow font-bold text-lg flex justify-between items-center">
        <span>Community Chat</span>
        {user ? (
          <div className="flex gap-3 items-center">
            <span className="text-sm">
              {user.username} ({user.role}{user.role === "lawyer" && !user.approved ? " - Pending" : ""})
            </span>
            <button
              onClick={logout}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        ) : null}
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(msg => (
          <div
            key={msg._id}
            className={`flex ${msg.author.username === user?.username ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-xs md:max-w-md p-3 rounded-2xl shadow ${
              msg.author.username === user?.username
                ? "bg-blue-600 text-white rounded-br-none"
                : "bg-white text-gray-800 rounded-bl-none"
            }`}>
              <p className="text-sm font-semibold">
                {msg.author.username} ({msg.author.role}{msg.author.role === "lawyer" && !msg.author.approved ? " - Pending" : ""})
              </p>
              <p>{msg.content}</p>

              {msg.comments?.length > 0 && (
                <div className="mt-2 space-y-1">
                  {msg.comments.map(c => (
                    <div key={c._id} className="bg-gray-200 text-gray-800 p-2 rounded-lg text-sm">
                      <span className="font-medium">
                        {c.author.username} ({c.author.role}{c.author.role === "lawyer" && !c.author.approved ? " - Pending" : ""}):
                      </span> {c.content}
                    </div>
                  ))}
                </div>
              )}

              <form onSubmit={(e) => handleCommentSubmit(msg._id, e)} className="flex mt-2 space-x-2">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={commentInputs[msg._id] || ""}
                  onChange={e => setCommentInputs({ ...commentInputs, [msg._id]: e.target.value })}
                  className="flex-1 border border-gray-300 rounded p-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <button type="submit" className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition">
                  Reply
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="sticky bottom-2 mx-4 bg-white flex items-center gap-2 shadow rounded-full p-2">
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={e => setInput(e.target.value)}
          className="flex-1 border-none focus:ring-0 px-4 py-2 rounded-full focus:outline-none"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition">
          Send
        </button>
      </form>

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </div>
  );
}
