import { useEffect, useState } from "react";

export default function Result({ question }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!question) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Replace with your API endpoint
        const res = await fetch("http://192.168.1.59:8000/ask", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ query: question  }), // sending question as JSON
        });

         if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);

        const json = await res.json();
        setData(json);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [question]);

  return (
    <div className="mt-6 rounded-xl border bg-card p-6 shadow-sm">
  <h2 className="text-lg font-semibold">Your Result</h2>

  {loading && <p>Processing your query...</p>}
  {error && <p className="text-red-500">❌ {error}</p>}

  {data && (
    <div className="mt-2">
      <p><strong>You asked:</strong> {question}</p>
      <p className="whitespace-pre-line break-words text-sm mt-2">
        {data.answer}
      </p>
    </div>
  )}
</div>

  );
}
