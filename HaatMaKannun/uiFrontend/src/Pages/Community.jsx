"use client";
import React, { useState, useEffect, useRef } from "react";

export default function Community() {
  const [user, setUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [commentInputs, setCommentInputs] = useState({});
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [form, setForm] = useState({ email: "", password: "", username: "", role: "user" });
  const endRef = useRef(null); // For auto-scroll

  const demoUsers = [
    { username: "Alice", role: "user" },
    { username: "Bob", role: "lawyer" },
    { username: "sisir", role: "user" },
    { username: "Krishna", role: "user" },
    { username: "  Hari lal", role: "user" },
    { username: "Sujan", role: "user" },
    { username: "Sushila", role: "lawyer" },
  ];

  useEffect(() => {
    const savedUser = localStorage.getItem("demoUser");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  // Auto-generate random messages
  useEffect(() => {
    const interval = setInterval(() => {
      const randomUser = demoUsers[Math.floor(Math.random() * demoUsers.length)];
      const randomMsg = {
        _id: Date.now(),
        author: randomUser,
        content: ["I want to know कसरी property dispute file गर्न सक्छु?",
  "Which documents are required for नयाँ business registration?",
  "Can someone explain प्रक्रिया of getting a legal notice?",
  "How do I check recently amended कानून?",
  "म traffic fine challenge गर्न सक्छु कसरी?",
  "How to draft a simple rental agreement contract?",
  "Inheritance laws बारे advice चाहिन्छ।",
  "Is there time limit for consumer complaint file गर्न?",
  "Tenant legally rent withhold गर्न सक्छ repairs को लागि?",
  "How to verify if lawyer certified छ in my city?",
  "Property ownership change after death procedure के हो?",
  "Intellectual property rights basics बुझ्न चाहन्छु।",
  "कसरी legal case fast track गर्न सकिन्छ?",
  "Can anyone explain civil law vs criminal law भिन्नता?",
  "Which steps are needed to register NGO in Nepal?",
  "Court fees and process बारे जानकारी चाहिन्छ।",
  "म legal aid apply कसरी गर्न सक्छु?",
  "How do I check law updates on government website?",
  "Dispute settlement without lawyer सम्भव छ?",
  "Can someone help me draft simple contract for services?"][Math.floor(Math.random() * 4)],
        comments: [],
      };
      setMessages((prev) => [...prev, randomMsg]); // Append at bottom
    }, Math.floor(Math.random() * 5000) + 11000);
    return () => clearInterval(interval);
  }, []);

  // Auto-scroll to latest message
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleAuth = (e) => {
    e.preventDefault();
    const { email, password, username, role } = form;
    if (authMode === "register") {
      localStorage.setItem(email, JSON.stringify({ email, password, username, role }));
      alert("Registered! Now login.");
      setAuthMode("login");
      setForm({ email: "", password: "", username: "", role: "user" });
    } else {
      const saved = localStorage.getItem(email);
      if (!saved) return alert("User not found!");
      const savedData = JSON.parse(saved);
      if (savedData.password !== password) return alert("Wrong password!");
      setUser(savedData);
      localStorage.setItem("demoUser", JSON.stringify(savedData));
      setShowAuth(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("demoUser");
  };

  // Add new message
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const newMsg = { _id: Date.now(), author: user, content: input, comments: [] };
    setMessages((prev) => [...prev, newMsg]); // Append at bottom
    setInput("");
  };

  // Add comment
  const handleCommentSubmit = (postId, e) => {
    e.preventDefault();
    const comment = commentInputs[postId];
    if (!comment?.trim()) return;
    setMessages(
      messages.map((msg) =>
        msg._id === postId
          ? { ...msg, comments: [...msg.comments, { _id: Date.now(), author: user, content: comment }] }
          : msg
      )
    );
    setCommentInputs({ ...commentInputs, [postId]: "" });
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <header className="p-4 bg-white shadow font-bold text-lg flex justify-between items-center">
        <span>Community Chat Demo</span>
        {user ? (
          <div className="flex gap-3 items-center">
            <span>{user.username} ({user.role})</span>
            <button onClick={logout} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
              Logout
            </button>
          </div>
        ) : (
          <button onClick={() => setShowAuth(true)} className="bg-blue-500 text-white px-3 py-1 rounded">
            Login / Register
          </button>
        )}
      </header>

      {/* Auth Modal */}
      {showAuth && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <form
            onSubmit={handleAuth}
            className="bg-white p-6 rounded shadow-md w-80 flex flex-col gap-3"
          >
            {authMode === "register" && (
              <>
                <input
                  type="text"
                  placeholder="Username"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  required
                  className="border p-2 rounded"
                />
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="border p-2 rounded"
                >
                  <option value="user">User</option>
                  <option value="lawyer">Lawyer</option>
                </select>
              </>
            )}
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              className="border p-2 rounded"
            />
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              className="border p-2 rounded"
            />
            <button type="submit" className="bg-blue-600 text-white p-2 rounded">
              {authMode === "register" ? "Register" : "Login"}
            </button>
            <p className="text-sm text-center">
              {authMode === "register" ? "Already have account?" : "No account?"}{" "}
              <span
                className="text-blue-500 cursor-pointer"
                onClick={() => setAuthMode(authMode === "register" ? "login" : "register")}
              >
                {authMode === "register" ? "Login" : "Register"}
              </span>
            </p>
            <button type="button" className="text-red-500 text-sm mt-2" onClick={() => setShowAuth(false)}>
              Close
            </button>
          </form>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg._id} className={`flex ${msg.author.username === user?.username ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-xs md:max-w-md p-3 rounded-2xl shadow ${msg.author.username === user?.username ? "bg-blue-600 text-white rounded-br-none" : "bg-white text-gray-800 rounded-bl-none"}`}>
              <p className="text-sm font-semibold">{msg.author.username} ({msg.author.role})</p>
              <p>{msg.content}</p>

              {/* Comments */}
              {msg.comments?.length > 0 && (
                <div className="mt-2 space-y-1">
                  {msg.comments.map((c) => (
                    <div key={c._id} className="bg-gray-200 text-gray-800 p-2 rounded-lg text-sm">
                      <span className="font-medium">{c.author.username} ({c.author.role}):</span> {c.content}
                    </div>
                  ))}
                </div>
              )}

              {/* Comment input */}
              {user && (
                <form onSubmit={(e) => handleCommentSubmit(msg._id, e)} className="flex mt-2 space-x-2">
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    value={commentInputs[msg._id] || ""}
                    onChange={(e) =>
                      setCommentInputs({ ...commentInputs, [msg._id]: e.target.value })
                    }
                    className="flex-1 border border-gray-300 rounded p-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <button type="submit" className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">
                    Reply
                  </button>
                </form>
              )}
            </div>
          </div>
        ))}
        <div ref={endRef} /> {/* Auto-scroll target */}
      </div>

      {/* New message input */}
      {user && (
        <form onSubmit={handleSubmit} className="sticky bottom-2 mx-4 bg-white flex items-center gap-2 shadow rounded-full p-2">
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 border-none focus:ring-0 px-4 py-2 rounded-full focus:outline-none"
          />
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700">
            Send
          </button>
        </form>
      )}
    </div>
  );
}
