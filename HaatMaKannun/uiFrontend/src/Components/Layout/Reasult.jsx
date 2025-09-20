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
        const res = await fetch("http://192.168.5.6:8000/ask", {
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
      {error && <p style={{ color: "red" }}>❌ {error}</p>}

      {data && (
        <div className="mt-2">
          <p><strong>You asked:</strong> {question}</p>
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
