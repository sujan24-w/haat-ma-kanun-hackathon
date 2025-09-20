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
    <div className="relative overflow-hidden rounded-xl border bg-white p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-in-out origin-left"></div>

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
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm hover:opacity-95 transition"
            >
              Contact
            </a>
            <a
              href={`/Lawyers/${lawyer._id}`}
              className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm hover:bg-gray-50 transition"
            >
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
      <div className="mb-6 rounded-xl border bg-card p-6 shadow-sm text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Find a Lawyer</h1>
        <p className="mt-2 text-sm sm:text-base text-muted-foreground">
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
      <div className="rounded-xl border bg-card p-6 shadow-sm text-center sm:text-left">
        <h2 className="text-lg sm:text-xl font-semibold">More ways we help</h2>
        <p className="mt-2 text-sm sm:text-base text-muted-foreground">
          If you don't find a match, submit your question and we'll connect you.
        </p>
      </div>
    </section>
  );
}
