import { useEffect, useState } from "react";
import api from "../utils/api";

export default function AdminDashboard() {
  const [pendingLawyers, setPendingLawyers] = useState([]);

  const fetchPendingLawyers = async () => {
    const token = JSON.parse(localStorage.getItem("user"))?.token;
    const res = await api.get("/auth/pending-lawyers", { headers: { "x-auth-token": token } });
    setPendingLawyers(res.data);
  };

  const approveLawyer = async (id) => {
    const token = JSON.parse(localStorage.getItem("user"))?.token;
    await api.post(`/auth/approve-lawyer/${id}`, {}, { headers: { "x-auth-token": token } });
    fetchPendingLawyers();
  };

  useEffect(() => { fetchPendingLawyers(); }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard - Pending Lawyers</h2>
      {pendingLawyers.length === 0 ? <p>No pending lawyers</p> : (
        <ul>
          {pendingLawyers.map(l => (
            <li key={l._id} className="flex justify-between border p-2 mb-2 rounded">
              <span>{l.username}</span>
              <button onClick={() => approveLawyer(l._id)} className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600">Approve</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
 