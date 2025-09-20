import React from "react";

export default function AboutUs() {
  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1A2E4B] mb-4">
          ⚖ About Us – Hamro Adhikar
        </h1>
        <p className="text-gray-700 text-base sm:text-lg">
          Welcome to Hamro Adhikar, an open-source initiative built to make the
          Right to Information (RTI) and access to justice in Nepal simple,
          transparent, and accessible to everyone.
        </p>
      </div>

      {/* Our Story */}
      <div className="mb-12 space-y-4">
        <p className="text-gray-700 text-base sm:text-lg">
          We are a team of passionate students and innovators who believe that
          law should be for the people, not hidden in complex books. Our goal is
          to empower citizens with knowledge of their rights, while also
          creating a safe space to connect with verified legal professionals.
        </p>
      </div>

      {/* Mission */}
      <div className="mb-12">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#1A2E4B] mb-4">
          🌟 Our Mission
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>To simplify Nepalese laws, acts, and amendments for everyday people.</li>
          <li>To build a community-driven platform where citizens can seek legal help.</li>
          <li>To use AI and open-source technology for fairness, transparency, and awareness.</li>
        </ul>
      </div>

      {/* What We Provide */}
      <div className="mb-12">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#1A2E4B] mb-4">
          💡 What We Provide
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li><strong>AI Chatbot:</strong> Ask legal questions and get instant, simplified answers based on Nepalese laws.</li>
          <li><strong>Community Platform:</strong> Post queries privately and receive responses from registered lawyers.</li>
          <li><strong>Legal Resources:</strong> Access acts, amendments, and important regulations in one place.</li>
          <li><strong>Articles & Blogs:</strong> Stay updated with daily insights and explainers on legal topics.</li>
          <li><strong>Lawyer Directory:</strong> Find and connect with registered lawyers across Nepal.</li>
          <li><strong>FAQs & Helplines:</strong> Quick answers to common questions + emergency contact numbers.</li>
        </ul>
      </div>

      {/* Why This Matters */}
      <div className="mb-12">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#1A2E4B] mb-4">
          🌍 Why This Matters
        </h2>
        <p className="text-gray-700 text-base sm:text-lg">
          In Nepal, legal awareness is often limited and scattered. Hamro Adhikar bridges this gap by using technology to bring legal literacy, community support, and verified guidance into the hands of citizens. Whether you are a student, worker, or professional — knowing your rights is the first step towards empowerment.
        </p>
      </div>

      {/* Open Source & Collaboration */}
      <div className="mb-12">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#1A2E4B] mb-4">
          👐 Open Source & Collaboration
        </h2>
        <p className="text-gray-700 text-base sm:text-lg">
          This project is powered by free and open-source tools such as FastAPI, Streamlit, and Gemini AI, and is trained on verified legal documents, amendments, and resources. We welcome collaboration and contributions to make this platform stronger and more reliable.
        </p>
      </div>

      {/* Vision */}
      <div className="mb-12">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#1A2E4B] mb-4">
          🚀 Our Vision
        </h2>
        <p className="text-gray-700 text-base sm:text-lg">
          A Nepal where every citizen understands their rights, legal help is accessible to all, and technology creates a bridge between justice and the people.
        </p>
      </div>
    </section>
  );
}
