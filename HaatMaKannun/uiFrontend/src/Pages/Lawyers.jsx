import { useState } from "react";

const SAMPLE = [
  {
    id: "1",
    name: "Adv. Maya Shrestha",
    role: "Senior Lawyer",
    description:
      "Specializes in family law and consumer rights. 12 years of courtroom experience and mediation expertise.",
    rating: 4.8,
    phone: "+977-980-000-1111",
    email: "maya.shrestha@example.com",
    image: "/placeholder.svg",
  },
  {
    id: "2",
    name: "Prof. Ramesh Koirala",
    role: "Law Professor",
    description:
      "Academic and practitioner with focus on constitutional law and legal research. Available for consultations.",
    rating: 4.6,
    phone: "+977-980-000-2222",
    email: "ramesh.koirala@example.com",
    image: "/placeholder.svg",
  },
  {
    id: "3",
    name: "Adv. Sita Gurung",
    role: "Corporate Lawyer",
    description:
      "Experienced in corporate compliance, contracts, and dispute resolution for SMEs and startups.",
    rating: 4.4,
    phone: "+977-980-000-3333",
    email: "sita.gurung@example.com",
    image: "/placeholder.svg",
  },
  {
    id: "4",
    name: "Adv. Prakash Thapa",
    role: "Criminal Defense",
    description:
      "Focused defender with multiple high-profile acquittals and strong negotiation skills.",
    rating: 4.7,
    phone: "+977-980-000-4444",
    email: "prakash.thapa@example.com",
    image: "/placeholder.svg",
  },
  {
    id: "5",
    name: "Adv. Aman Chhettri",
    role: "Gen z Defense",
    description:
      "Focused defender with multiple high-profile acquittals and strong negotiation skills.",
    rating: 4.7,
    phone: "+977-980-000-4444",
    email: "prakash.thapa@example.com",
    image: "/placeholder.svg",
  }
];

function Stars({ value }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;

  return (
    <div className="flex items-center gap-1 text-yellow-500">
      {Array.from({ length: full }).map((_, i) => (
        <svg key={`f${i}`} className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.965a1 1 0 0 0 .95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.376 2.455a1 1 0 0 0-.364 1.118l1.287 3.965c.3.921-.755 1.688-1.539 1.118L10 13.347l-3.376 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.965a1 1 0 0 0-.364-1.118L2.632 9.392c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 0 0 .95-.69l1.286-3.965z" />
        </svg>
      ))}
      {half === 1 && (
        <svg className="h-4 w-4" viewBox="0 0 20 20" aria-hidden="true">
          <defs>
            <linearGradient id="half">
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.965a1 1 0 0 0 .95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.376 2.455a1 1 0 0 0-.364 1.118l1.287 3.965c.3.921-.755 1.688-1.539 1.118L10 13.347l-3.376 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.965a1 1 0 0 0-.364-1.118L2.632 9.392c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 0 0 .95-.69l1.286-3.965z" fill="url(#half)" stroke="currentColor" />
        </svg>
      )}
      {Array.from({ length: empty }).map((_, i) => (
        <svg key={`e${i}`} className="h-4 w-4 text-gray-300" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.965a1 1 0 0 0 .95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.376 2.455a1 1 0 0 0-.364 1.118l1.287 3.965c.3.921-.755 1.688-1.539 1.118L10 13.347l-3.376 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.965a1 1 0 0 0-.364-1.118L2.632 9.392c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 0 0 .95-.69l1.286-3.965z" />
        </svg>
      ))}
    </div>
  );
}

export default function Lawyers() {
  const [lawyers] = useState(SAMPLE);

  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-6 rounded-xl border bg-card p-6 shadow-sm">
        <h1 className="text-3xl font-bold tracking-tight">Find a Lawyer</h1>
        <p className="mt-2 text-muted-foreground">
          Explore verified legal professionals. Browse profiles to find the right advisor for your needs.
        </p>
      </div>

      <div className="mb-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {lawyers.map((l) => (
          <article key={l.id} className="overflow-hidden rounded-xl border bg-white p-4 shadow-sm">
            <div className="flex items-start gap-4">
              <img src={l.image} alt={l.name} className="h-20 w-20 flex-shrink-0 rounded-md object-cover" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold leading-tight text-foreground">{l.name}</h3>
                    <p className="text-sm text-muted-foreground">{l.role}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Stars value={l.rating} />
                      <span className="ml-1 text-sm font-medium text-muted-foreground">{l.rating.toFixed(1)}</span>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-sm text-muted-foreground">{l.description}</p>

                <div className="mt-4 flex flex-col gap-2 text-sm">
                  {l.phone && (
                    <a href={`tel:${l.phone}`} className="flex items-center gap-2 text-primary hover:underline">
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M3 5.25v3.5c0 8.284 6.716 15 15 15h3.5" />
                      </svg>
                      {l.phone}
                    </a>
                  )}
                  {l.email && (
                    <a href={`mailto:${l.email}`} className="flex items-center gap-2 text-primary hover:underline">
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M3 8.5l9 6 9-6" />
                        <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M21 6H3v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6z" />
                      </svg>
                      {l.email}
                    </a>
                  )}
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <a
                    className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground shadow-sm hover:opacity-95"
                    href={`mailto:${l.email ?? ""}`}
                  >
                    Contact
                  </a>
                  <a
                    className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm hover:bg-gray-50"
                    href={`/Lawyers/${l.id}`}
                  >
                    View Profile
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="rounded-xl border bg-card p-6 shadow-sm">
        <h2 className="text-xl font-semibold">More ways we help</h2>
        <p className="mt-2 text-muted-foreground">
          If you don't find a match, submit your question and we'll connect you.
        </p>
      </div>
    </section>
  );
}
