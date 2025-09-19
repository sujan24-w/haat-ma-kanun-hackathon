import React, { useState } from "react";

// ---- Auth Modal ----
function AuthModal({ onLogin, onClose }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegister) {
      if (!username.trim() || !email.trim() || !password.trim()) return;
      // register mock
      onLogin(username); // save username
    } else {
      if (!email.trim() || !password.trim()) return;
      // login mock -> for now just return dummy username
      const dummyUsername = email.split("@")[0]; // fake mapping
      onLogin(dummyUsername);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-4">
          {isRegister ? "Register" : "Login"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <input
              type="text"
              placeholder="Username"
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          )}
          <input
            type="email"
            placeholder="Email"
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            {isRegister ? "Register" : "Login"}
          </button>
        </form>
        <p className="text-sm text-center mt-4">
          {isRegister ? "Already have an account?" : "Don’t have an account?"}{" "}
          <button
            className="text-blue-600 underline"
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? "Login" : "Register"}
          </button>
        </p>
        <button
          onClick={onClose}
          className="mt-4 w-full text-gray-500 text-sm underline"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

// ---- Community Component ----
export default function Community() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      author: "ClientUser",
      content: "How do I resolve this legal issues?",
      comments: [
        {
          id: 1,
          author: "ExpertJane",
          content: "Please provide me amore detail and  try again.",
        },
      ],
    },
  ]);

  const [input, setInput] = useState("");
  const [commentInputs, setCommentInputs] = useState({});
  const [user, setUser] = useState(null); // logged in username
  const [showAuth, setShowAuth] = useState(false);

  // handle new post
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      setShowAuth(true); // force login
      return;
    }
    if (!input.trim()) return;

    setMessages([
      ...messages,
      { id: Date.now(), author: user, content: input, comments: [] },
    ]);
    setInput("");
  };

  // handle comment
  const handleCommentSubmit = (postId, e) => {
    e.preventDefault();
    if (!user) {
      setShowAuth(true); // force login
      return;
    }
    const comment = commentInputs[postId];
    if (!comment || !comment.trim()) return;

    setMessages(
      messages.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                { id: Date.now(), author: user, content: comment },
              ],
            }
          : post
      )
    );
    setCommentInputs({ ...commentInputs, [postId]: "" });
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <header className="p-4 bg-white shadow font-bold text-lg text-center">
        Community Chat
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.author === user ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-xs md:max-w-md p-3 rounded-2xl shadow ${
                msg.author === user
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-white text-gray-800 rounded-bl-none"
              }`}
            >
              <p className="text-sm font-semibold">{msg.author}</p>
              <p>{msg.content}</p>

              {/* Comments */}
              {msg.comments?.length > 0 && (
                <div className="mt-2 space-y-1">
                  {msg.comments.map((c) => (
                    <div
                      key={c.id}
                      className="bg-gray-200 text-gray-800 p-2 rounded-lg text-sm"
                    >
                      <span className="font-medium">{c.author}:</span> {c.content}
                    </div>
                  ))}
                </div>
              )}

              {/* Add Comment */}
              <form
                onSubmit={(e) => handleCommentSubmit(msg.id, e)}
                className="flex mt-2 space-x-2"
              >
                <input
                  type="text"
                  className="flex-1 border border-gray-300 rounded p-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Add a comment..."
                  value={commentInputs[msg.id] || ""}
                  onChange={(e) =>
                    setCommentInputs({ ...commentInputs, [msg.id]: e.target.value })
                  }
                />
                <button
                  type="submit"
                  className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
                >
                  Reply
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={handleSubmit}
        className="sticky bottom-2 mx-4 bg-white flex items-center gap-2 shadow rounded-full p-2"
      >
        <input
          type="text"
          className="flex-1 border-none focus:ring-0 px-4 py-2 rounded-full focus:outline-none"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition"
        >
          Send
        </button>
      </form>

      {/* Auth Modal */}
      {showAuth && (
        <AuthModal onLogin={setUser} onClose={() => setShowAuth(false)} />
      )}
    </div>
  );
}
