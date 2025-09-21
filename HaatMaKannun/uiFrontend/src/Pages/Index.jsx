"use client";
import { useState, useRef, useEffect } from "react";
import Result from "../Components/Layout/Reasult";

// Emergency helplines data
const emergencyNumbers = [
  { label: "Police Emergency", number: "100" },
  { label: "Fire Brigade", number: "101" },
  { label: "Ambulance / Medical", number: "102" },
  { label: "National Human Rights Commission (NHRC)", number: "1149" },
  { label: "Women’s Helpline", number: "1145" },
  { label: "Women Police Helpline", number: "1091" },
  { label: "Child Helpline", number: "1098" },
  { label: "Suicide Prevention Hotline (TUTH)", number: "9840021600" },
  { label: "Mental Health Helpline", number: "16600102005" },
  { label: "Suicide Prevention (KOSHISH)", number: "9813161161" },
];

export default function Index() {
  const [inputValue, setInputValue] = useState("");
  const [history, setHistory] = useState([]);
  const resultsEndRef = useRef(null);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setHistory((prev) => [...prev, { id: Date.now(), question: inputValue }]);
    setInputValue("");
  };

  // Auto scroll down when new messages are added
  useEffect(() => {
    resultsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  return (
    <div className="w-full flex flex-col bg-gradient-to-br from-[#F0F2F5] to-[#E8ECF1] font-[Giga Sans] min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-5rem)]">
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[45%_55%] gap-[5%] p-4  max-w-[1220px] w-full mx-auto">
        
        {/* LEFT SIDE */}
        <div className="flex flex-col gap-4 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 max-w-[720px] w-full" >
          
          {/* Welcome Card */}
          <div className="rounded-xl bg-gradient-to-br from-[#1A2E4B] to-[#1E3A8A] px-8 py-8 text-white shadow-xl hover:shadow-2xl transition-shadow duration-300 min-h-[310px] max-w-[700px] flex flex-col  w-full">
            <h1
              className="text-lg md:text-2xl font-bold tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Hamro Adhikar Portal
            </h1>
            <h2
              className="text-lg md:text-xl font-bold mt-4 mb-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Welcome
            </h2>
            <p className="text-[#D4AF37] text-sm font-semibold pt-6">
              Clear, reliable legal assistance at your fingertips.
            </p>
            <p className="mt-2 text-gray-200 text-xs leading-relaxed">
              This portal helps you get answers to legal questions, find
              emergency contacts, and connect with legal professionals in Nepal.
              <br />
              <b>Note:</b> This portal is not a substitute for professional
              legal advice.
            </p>
          </div>

          {/* Emergency Numbers */}
          <div className="w-full rounded-xl bg-white p-4 shadow-xl border border-gray-200 flex flex-col h-72 hover:shadow-2xl transition-shadow duration-300">
            <h3 className="text-base md:text-lg font-bold mb-3 text-center text-[#1A2E4B]">
              Emergency Helplines
            </h3>
            <div className="flex-1 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-300">
              {emergencyNumbers.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2 mb-2 shadow-sm border border-gray-200 hover:bg-gray-100"
                >
                  <span className="text-xs sm:text-sm font-semibold text-[#1A2E4B]">
                    {item.label}
                  </span>
                  <a
                    href={`tel:${item.number.replace(/-/g, "")}`}
                    aria-label={`Call ${item.label}`}
                    className="ml-2 px-2 sm:px-3 py-1 rounded-full bg-[#22C55E] text-white text-xs sm:text-sm font-semibold shadow hover:bg-green-600"
                  >
                    Call
                  </a>
                </div>
              ))}
            </div>
          </div> 
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col bg-white rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
          
          {/* Conversation / Results */}
          <div className="flex-1 overflow-y-auto p-3 md:p-4">
            {history.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-gray-400 italic">
                <p className="text-sm md:text-base">
                  No queries yet. Start a conversation!
                </p>
              </div>
            )}
            {history.map((item, idx) => (
              <div
                key={item.id}
                className={`rounded-lg p-3 md:p-4 mb-3 ${
                  idx % 2 === 0 ? "bg-gray-50" : "bg-white"
                }`}
              >
                <Result question={item.question} />
              </div>
            ))}
            <div ref={resultsEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={onSubmit}
            className="p-3 md:p-4 border-t border-gray-200 flex gap-2"
          >
            <textarea
              rows={1}
              className="flex-1 min-h-[40px] max-h-32 resize-y rounded-lg bg-gray-100 px-3 py-2 text-sm md:text-base shadow-sm border border-gray-300 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none"
              placeholder="Type your legal question..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              required
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  onSubmit(e);
                }
              }}
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="rounded-full bg-gradient-to-r from-[#1A2E4B] to-[#1E3A8A] px-4 py-2 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100"
            >
              ➤
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
