
import { useState, useEffect } from "react";
import Footer from "../Components/Footer";

export default function FAQs() {
  const faqItems = [
    {
      id: "item-1",
      question: "How can I file for a divorce?",
      answer:
        "You can file for divorce at the district court. Grounds include abuse, abandonment, failure to provide, or mutual agreement. Required documents: citizenship, marriage certificate, and application.",
    },
    {
      id: "item-2",
      question: "My partner wants a divorce but I don’t. What can I do?",
      answer:
        "If one spouse insists, the court may still grant divorce. You can present objections during hearings regarding property division and child custody.",
    },
    {
      id: "item-3",
      question: "What are the rights of a daughter to her father’s property in Nepal?",
      answer:
        "Under the Muluki Civil Code, 2074, daughters have equal inheritance rights to sons. They can claim parental property by birth.",
    },
    {
      id: "item-4",
      question: "What documents are needed to file a case for property partition?",
      answer:
        "• Citizenship certificates of family members\n• Relationship verification letter\n• Land ownership documents (Lalpurja)\n• Application to the district court",
    },
    {
      id: "item-5",
      question: "Is double marriage illegal in Nepal?",
      answer:
        "Yes. Bigamy is prohibited under the Muluki Civil Code, 2074. The guilty party can face imprisonment up to 5 years and fines.",
    },
    {
      id: "item-6",
      question: "What are the laws against the dowry system?",
      answer:
        "The Social Practices (Reform) Act, 2033 bans giving, taking, or demanding dowry. Violation can result in imprisonment up to 3 years or fines up to Rs. 10,000.",
    },
    {
      id: "item-7",
      question: "What are my rights if I am a victim of rape?",
      answer:
        "Victims have the right to:\n• File an FIR at police (100)\n• Free medical care and evidence collection\n• Confidential investigation and free legal aid\nRape is punishable under Penal Code, 2074 with up to 20 years imprisonment depending on the case.",
    },
    {
      id: "item-8",
      question: "What are my options if I face domestic violence?",
      answer:
        "You can:\n• Call 1145 (Women’s Helpline)\n• File a complaint at the nearest police station\n• Seek protection orders, shelter, and compensation under the Domestic Violence Act, 2066",
    },
    {
      id: "item-9",
      question: "What is the role of the Women’s Commission in Nepal? Can they help me?",
      answer:
        "Yes. The National Women Commission (1145) provides legal aid, shelters, mediation, and coordinates with police to protect women from violence or discrimination.",
    },
    {
      id: "item-10",
      question: "What evidence do I need to collect if I want to report a case of violence?",
      answer:
        "• Medical report (if injured)\n• Photos/videos\n• Witness statements\n• Digital records (texts, calls, voice recordings)",
    },
    {
      id: "item-11",
      question: "What actions can I take against corruption?",
      answer:
        "Report to the Commission for Investigation of Abuse of Authority (CIAA) by dialing 107, visiting their office, or filing online.",
    },
    {
      id: "item-12",
      question: "Can a bank refuse to provide an ATM card to a blind person? What laws protect me?",
      answer:
        "No. Denying services to the disabled is discrimination, which is illegal under the Rights of Persons with Disabilities Act, 2074. You can complain to Nepal Rastra Bank or NHRC (1149).",
    },
    {
      id: "item-13",
      question: "Which government bodies can I complain to if a bank denies me service because of my disability?",
      answer:
        "• Nepal Rastra Bank (financial regulator)\n• National Human Rights Commission (1149)\n• National Federation of Disabled Nepal",
    },
    {
      id: "item-14",
      question: "What is the process for filing a complaint with the National Human Rights Commission?",
      answer:
        "You can:\n• Call the NHRC hotline 1149\n• Visit their office\n• Submit an online complaint with details and proof of violation",
    },
    {
      id: "item-15",
      question: "How can I learn about a specific law in Nepal?",
      answer:
        "Visit the Nepal Law Commission website (www.lawcommission.gov.np), or consult with a licensed lawyer.",
    },
    {
      id: "item-16",
      question: "Is a voice recording valid as evidence in Nepal?",
      answer:
        "Yes, under the Evidence Act, voice recordings are valid if they are genuine, relevant, and verified by experts.",
    },
    {
      id: "item-17",
      question: "How do I file a complaint with the police after a vehicle accident?",
      answer:
        "Call 100 or visit the nearest police station. File an FIR with details of the accident, driver, and witnesses. Police will investigate.",
    },
    {
      id: "item-18",
      question: "What does the National Penal Code, 2074 say about reckless driving?",
      answer:
        "Reckless driving is a criminal offense. Offenders face imprisonment, fines, and license suspension depending on severity.",
    },
    {
      id: "item-19",
      question: "Can I get compensation for injuries after a road accident? What is the process?",
      answer:
        "Yes. File a claim with the Insurance Board (if insured) or file a compensation case in the district court. The responsible driver/owner may be ordered to pay damages.",
    },
    {
      id: "item-20",
      question: "What are the legal punishments for holding someone’s citizenship intentionally?",
      answer:
        "Withholding another person’s citizenship is illegal. Offenders can face up to 1 year imprisonment or fines under the Citizenship Act and Penal Code 2074.",
    },
  ];
 const emergencyNumbers = [
    { label: "Police Emergency", number: "100" },
    { label: "Fire Brigade", number: "101" },
    { label: "Ambulance / Medical", number: "102" },
    { label: "National Human Rights Commission (NHRC)", number: "1149" },
    { label: "Women’s Helpline", number: "1145" },
    { label: "Women Police Helpline", number: "1091" },
    { label: "Child Helpline", number: "1098" },
    { label: "Suicide Prevention Hotline (TUTH)", number: "9840021600" },
    { label: "Mental Health Helpline", number: "1660-010-2005" },
    { label: "Suicide Prevention (KOSHISH)", number: "9813-161-161" },
  ];

  const [openItem, setOpenItem] = useState(null);
  const [visibleCount, setVisibleCount] = useState(8); // show first 8 initially
  const [showTopBtn, setShowTopBtn] = useState(false);

  const toggleItem = (id) => {
    setOpenItem(openItem === id ? null : id);
  };

  // Scroll detection for Go to Top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) setShowTopBtn(true);
      else setShowTopBtn(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showMore = () => {
    setVisibleCount((prev) => prev + 8);
  };

  return (
    <>
      <section className="bg-[#F7F7F7] min-h-screen py-10">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          {/* Full-width Title */}
          <div className="w-full text-center mb-8">
            <h2
              className="text-3xl font-bold md:text-4xl lg:text-5xl"
              style={{ color: "#0A2342", fontFamily: "'Playfair Display', serif" }}
            >
              Frequently Asked Questions on Nepali Laws
            </h2>
            <p className="text-gray-600 mt-4 font-sans text-lg">
              Find answers to some of the most common legal questions citizens often ask in Nepal.
            </p>
          </div>

          {/* Two-column layout */}
          <div className="flex flex-col md:flex-row gap-8">
            {/* FAQ Section - 70% */}
            <div className="w-full md:w-[70%]">
              <div
                className="w-full rounded-2xl border px-6 py-4 shadow-lg"
                style={{
                  background: "#e6f0fa",
                  borderColor: "#b6d4f5",
                }}
              >
                {faqItems.slice(0, visibleCount).map((item) => (
                  <div
                    key={item.id}
                    className="border-b border-dashed py-3 last:border-none transition-all"
                    style={{ borderColor: "#b6d4f5" }}
                  >
                    <button
                      className="flex w-full items-center justify-between text-left text-base font-semibold text-[#0A2342] hover:text-[#1D6F42] cursor-pointer focus:outline-none font-sans"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={openItem === item.id}
                    >
                      <span>{item.question}</span>
                      <span className="ml-2 text-2xl font-bold text-[#C5A25D]">
                        {openItem === item.id ? "−" : "+"}
                      </span>
                    </button>

                    {openItem === item.id && (
                      <div className="mt-3 rounded-lg bg-white px-4 py-3 text-base text-[#222222] shadow-inner whitespace-pre-line border border-blue-100 font-sans">
                        {item.answer}
                      </div>
                    )}
                  </div>
                ))}

                {/* Show More button */}
                {visibleCount < faqItems.length && (
                  <div className="text-center mt-4">
                    <button
                      onClick={showMore}
                      className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
                    >
                      Show More
                    </button>
                  </div>
                )}
              </div>

              <p className="text-gray-500 mt-6 px-6 text-center font-sans">
                Can't find what you're looking for? Contact a{" "}
                <a href="#" className="text-[#1D6F42] font-medium hover:underline">
                  legal aid service
                </a>{" "}
                or visit the{" "}
                <a
                  href="https://www.lawcommission.gov.np"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C5A25D] font-medium hover:underline"
                >
                  Nepal Law Commission
                </a>{" "}
                website.
              </p>
            </div>

            {/* Emergency Numbers Section - 30% */}
            <div className="w-full md:w-[30%]">
              <div
                className="rounded-2xl shadow-lg p-6 mb-6"
                style={{
                  background: "#ffe5e5",
                  color: "#b1001a",
                }}
              >
                <h3
                  className="text-2xl font-bold mb-4 text-center"
                  style={{ color: "#b1001a", fontFamily: "'Playfair Display', serif" }}
                >
                  Emergency Numbers
                </h3>
                <div className="flex flex-col gap-3">
                  {emergencyNumbers.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between bg-white/40 rounded-lg px-3 py-2"
                    >
                      <span className="font-medium text-sm">{item.label}</span>
                      <a
                        href={`tel:${item.number.replace(/-/g, "")}`}
                        className="ml-3 inline-flex items-center gap-2 px-2.5 py-1 rounded bg-white text-red-700 font-semibold shadow hover:bg-gray-100 transition text-sm"
                        style={{ minWidth: 60, justifyContent: "center" }}
                      >
                        Call
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Go to Top Button */}
      {showTopBtn && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-blue-700 transition"
        >
          ↑ Top
        </button>
      )}

      <Footer />
    </>
  );
}
