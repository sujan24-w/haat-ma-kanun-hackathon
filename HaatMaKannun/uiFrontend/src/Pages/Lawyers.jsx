import React, { useState, useEffect } from "react";

// ⭐ Stars Component (simplified)
function Stars({ value }) {
  return (
    <div className="flex items-center gap-1 text-yellow-500">
      {Array.from({ length: 5 }).map((_, i) => {
        if (i < Math.floor(value)) return <FullStar key={i} />;
        if (i < value) return <HalfStar key={i} />;
        return <EmptyStar key={i} />;
      })}
    </div>
  );
}

const FullStar = () => (
  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.965a1 1 0 0 0 .95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.376 2.455a1 1 0 0 0-.364 1.118l1.287 3.965c.3.921-.755 1.688-1.539 1.118L10 13.347l-3.376 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.965a1 1 0 0 0-.364-1.118L2.632 9.392c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 0 0 .95-.69l1.286-3.965z" />
  </svg>
);

const HalfStar = () => (
  <svg className="h-4 w-4" viewBox="0 0 20 20">
    <defs>
      <linearGradient id="half">
        <stop offset="50%" stopColor="currentColor" />
        <stop offset="50%" stopColor="transparent" />
      </linearGradient>
    </defs>
    <path
      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.965a1 1 0 0 0 .95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.376 2.455a1 1 0 0 0-.364 1.118l1.287 3.965c.3.921-.755 1.688-1.539 1.118L10 13.347l-3.376 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.965a1 1 0 0 0-.364-1.118L2.632 9.392c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 0 0 .95-.69l1.286-3.965z"
      fill="url(#half)"
      stroke="currentColor"
    />
  </svg>
);

const EmptyStar = () => (
  <svg className="h-4 w-4 text-gray-300" viewBox="0 0 20 20" fill="currentColor">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.965a1 1 0 0 0 .95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.376 2.455a1 1 0 0 0-.364 1.118l1.287 3.965c.3.921-.755 1.688-1.539 1.118L10 13.347l-3.376 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.965a1 1 0 0 0-.364-1.118L2.632 9.392c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 0 0 .95-.69l1.286-3.965z" />
  </svg>
);

// 💀 Skeleton Card
function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-xl border bg-white p-5 shadow-sm h-60"></div>
  );
}

// 👨‍⚖️ Lawyer Card
function LawyerCard({ lawyer }) {
  const contactKeys = ["phone", "email"];
  return (
    <div className="relative overflow-hidden rounded-xl border bg-white p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group backdrop-blur-sm">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#1A2E4B] via-[#D4AF37] to-[#1E3A8A] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out origin-left"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div className="flex flex-col sm:flex-row items-start gap-4">
        <img
          src={lawyer.imageURL || "/placeholder.svg"}
          alt={lawyer.name}
          className="h-20 w-20 flex-shrink-0 rounded-md object-cover border"
        />
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between gap-2">
            <div>
              <h3 className="text-lg font-semibold">{lawyer.name}</h3>
              <p className="text-sm text-muted-foreground">{lawyer.role}</p>
            </div>
            <div className="flex items-center gap-1">
              <Stars value={lawyer.rating} />
              <span className="ml-1 text-sm font-medium text-muted-foreground">
                {lawyer.rating.toFixed(1)}
              </span>
            </div>
          </div>

          <p className="mt-3 text-sm text-muted-foreground line-clamp-3">{lawyer.description}</p>

          <div className="mt-4 flex flex-col gap-1 text-sm">
            {contactKeys.map((key) =>
              lawyer[key] ? (
                <a
                  key={key}
                  href={`${key === "phone" ? "tel:" : "mailto:"}${lawyer[key]}`}
                  className="text-primary hover:underline"
                >
                  {lawyer[key]}
                </a>
              ) : null
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={`mailto:${lawyer.email ?? ""}`}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#1A2E4B] to-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Contact
            </a>
            <a
              href={`/Lawyers/${lawyer._id}`}
              className="inline-flex items-center gap-2 rounded-lg border-2 border-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#1A2E4B] hover:bg-[#D4AF37] hover:text-white transition-all duration-300 hover:shadow-lg"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              View Profile
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// 📌 Main Lawyers Component
export default function Lawyers() {
  const [lawyers, setLawyers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/lawyers")
      .then((res) => res.json())
      .then((data) => setLawyers(data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 rounded-xl border bg-gradient-to-r from-white to-gray-50 p-8 shadow-xl text-center sm:text-left relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#1A2E4B]/10 to-[#D4AF37]/10 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-[#1E3A8A]/10 to-[#D4AF37]/10 rounded-full translate-y-12 -translate-x-12"></div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1A2E4B] relative z-10">Find a Lawyer</h1>
        <p className="mt-3 text-base sm:text-lg text-gray-600 relative z-10">
          Explore verified legal professionals. Browse profiles to find the right advisor for your needs.
        </p>
      </div>

      {/* Grid of Cards */}
      <div className="mb-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
          : lawyers.map((l) => <LawyerCard key={l._id} lawyer={l} />)}
      </div>

      {/* Footer */}
      <div className="rounded-xl border bg-gradient-to-r from-[#1A2E4B] to-[#1E3A8A] p-8 shadow-xl text-center sm:text-left text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/5 to-transparent"></div>
        <div className="relative z-10">
          <h2 className="text-xl sm:text-2xl font-semibold mb-2">More ways we help</h2>
          <p className="text-base sm:text-lg text-gray-200 mb-4">
            If you don't find a match, submit your question and we'll connect you.
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#1A2E4B] shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            Ask a Question
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
