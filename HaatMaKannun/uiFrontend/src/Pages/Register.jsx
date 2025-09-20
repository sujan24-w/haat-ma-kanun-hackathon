import { useState, useContext } from "react";
import api from "../utils/api";
import { AuthContext } from "../context/AuthContext";

export default function Register() {
  const { login } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [msg, setMsg] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/register", { username, email, password, role });
      console.log("Register response:", res.data);
      login(res.data.user, res.data.token);
      setMsg(res.data.message);
    } catch (err) {
      setMsg(err.response?.data?.error || "Registration failed");
      console.log(err)
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Register</h2>
      <form onSubmit={handleRegister} className="flex flex-col gap-3">
        
        <input type="text" placeholder="Username" value={username}
         onChange={e => setUsername(e.target.value)} 
         className="px-4 py-2 border rounded" required />

        <input type="password" placeholder="Password" 
        value={password}
         onChange={e => setPassword(e.target.value)}
         className="px-4 py-2 border rounded" required />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="px-4 py-2 border rounded"
          required
        />
        <select value={role} onChange={e => setRole(e.target.value)} className="px-4 py-2 border rounded">
          <option value="user">User</option>
          <option value="lawyer">Lawyer</option>
        </select>
        <button className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600">Register</button>
      </form>
      {msg && <p className="mt-3 text-green-500">{msg}</p>}
    </div>
  );
}
