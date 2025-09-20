"use client";
import { useState, useRef, useEffect } from "react";
import Result from "../Components/Layout/Reasult";

export default function Index() {
  const [inputValue, setInputValue] = useState(""); // typing state
  const [history, setHistory] = useState([]); // store multiple QnA
  const resultsEndRef = useRef(null);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    setHistory((prev) => [
      ...prev,
      { id: Date.now(), question: inputValue }
    ]);
    setInputValue("");
  };

  useEffect(() => {
    resultsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  return (
    <div className="mx-auto max-w-6xl px-4 lg:px-0">
      {/* Header */}
      <div
        className="mb-8 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-400 p-6 shadow-lg text-white animate-pop"
        style={{ animationDelay: "80ms" }}
      >
        <h1 className="text-3xl font-bold tracking-tight">Haat Ma Kanun Portal</h1>
        <p className="mt-2 text-indigo-100">
          Get clear, reliable legal assistance at your fingertips...
        </p>
      </div>

      {/* Main Section */}
      <section className="flex flex-col-reverse lg:flex-row gap-6">
        {/* LEFT: Results (desktop) */}
        <div className="lg:basis-1/2 lg:max-h-[70vh] overflow-y-auto space-y-4 px-2">
          {history.length === 0 && (
            <p className="text-gray-400 italic text-center mt-4">
              No queries yet. Submit your first question!
            </p>
          )}
          {history.map((item, idx) => (
            <div
              key={item.id}
              className={`rounded-xl p-4 shadow-md transform transition-all duration-300 animate-fade-up`}
              style={{
                animationDelay: `${idx * 100}ms`,
                backgroundColor: idx % 2 === 0 ? "#E0F2FE" : "#F0FDF4",
                color: "#1F2937"
              }}
            >
              <Result question={item.question} />
            </div>
          ))}
          <div ref={resultsEndRef} />
        </div>

        {/* RIGHT: Input Form Desktop */}
        <div className="lg:basis-1/2 flex-1 hidden lg:block ">
          <form
            onSubmit={onSubmit}
            className="flex flex-col rounded-xl bg-indigo-50 p-6 shadow-md hover:shadow-lg transition-transform animate-pop"
            style={{ animationDelay: "200ms" }}
          >
            <h2 className="text-xl font-semibold text-indigo-700">Ask a Legal Question</h2>
            <textarea
              className="mt-4 h-32 w-full rounded-lg bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
              placeholder="Describe your legal question clearly..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              required
            />
            <button
              type="submit"
              className="mt-4 w-full rounded-lg bg-indigo-500 px-5 py-3 text-white font-semibold shadow-md hover:bg-indigo-600 transition transform active:scale-95"
            >
              Submit Query
            </button>
          </form>
        </div>
      </section>

      {/* MOBILE Bottom Input */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 border-t bg-white shadow-md p-3">
        <form onSubmit={onSubmit} className="flex gap-2">
          <textarea
            className="flex-1 h-12 resize-none rounded-lg bg-gray-50 px-3 py-2 text-sm shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition"
            placeholder="Type your question..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button
            type="submit"
            className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-indigo-600 transition"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
