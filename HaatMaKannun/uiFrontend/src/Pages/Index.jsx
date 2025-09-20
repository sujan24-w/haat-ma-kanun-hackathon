import { FormEvent, useState } from "react";
import Result from "../Components/Layout/Reasult";
export default function Index() {
  const [question, setQuestion] = useState("");
const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    // Handle submission: send question and optional file via API when connected
    setSubmitted(true);
  };

  return (

    <>
    <div className="mx-auto max-w-6xl">
      {/* Intro header card */}
      <div
        className="mb-8 rounded-xl border bg-card p-6 shadow-sm animate-pop hover:shadow-lg hover:-translate-y-1 transition-transform"
        style={{ animationDelay: "80ms" }}
      >
        <h1 className="text-3xl font-bold tracking-tight">Haat Ma Kanun Portal</h1>
        <p className="mt-2 text-muted-foreground">
          Get clear, reliable legal assistance at your fingertips. Ask questions, upload related
          documents, and discover resources to understand the law better.
        </p>
      </div>

      {/* Two-column responsive layout */}
      <section className="flex flex-col gap-6 lg:flex-row">
        {/* Left: description ~40% */}
        <div className="min-w-[260px] lg:basis-2/5">
          <div className="rounded-xl border bg-card p-6 shadow-sm animate-fade-up hover:shadow-lg hover:-translate-y-1 transition-transform" style={{ animationDelay: "140ms" }}>
            <h2 className="text-xl font-semibold">About the Portal</h2>
            <p className="mt-2 text-muted-foreground">
              Haat Ma Kanun connects you with accessible legal information and support. Use the form to
              ask your question — include a file if you have documents like contracts or notices — and our
              system will guide you toward the right answers.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary"/> Quick guidance on common legal topics</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary"/> Secure file upload for better context</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary"/> Tailored resources and references</li>
            </ul>
          </div>
        </div>

        {/* Right: form (remaining width) */}
        <div className="min-w-[320px] flex-1">
          <form onSubmit={onSubmit} className="rounded-xl border bg-card p-6 shadow-sm animate-fade-up hover:shadow-lg hover:-translate-y-1 transition-transform" style={{ animationDelay: "200ms" }}>
            <h2 className="text-xl font-semibold">Ask a Legal Question</h2>

            <div className="mt-4 grid gap-4">
              <div>
                <label htmlFor="question" className="mb-2 block text-sm font-medium text-foreground/90">
                  Your question
                </label>
                <textarea
                  id="question"
                  className="h-28 w-full resize-y rounded-lg border bg-white/80 px-3 py-2 text-sm shadow-sm outline-none transition focus:border-primary/40 focus:ring-4 focus:ring-primary/20"
                  placeholder="Describe your legal question clearly..."
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  required
                />
              </div>

              

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-primary/80 px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:from-primary/90 hover:to-primary/70 focus:outline-none focus:ring-4 focus:ring-primary/20 active:translate-y-px md:w-auto"
                >
                  Submit Query
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>

   



 {submitted && <Result question={question} />}

    </>
  );
}
