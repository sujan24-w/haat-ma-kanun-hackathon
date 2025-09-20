import { useState, useContext } from "react";
import api from "../utils/api";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const { loginUser } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
console.log("Login response:", res.data); 

      loginUser(res.data.user,res.data.token);
      setMsg(`Welcome, ${res.data.username}`);
    } catch (err) {
      setMsg(err.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={handleLogin} className="flex flex-col gap-3">
        <input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} className="px-4 py-2 border rounded" required />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="px-4 py-2 border rounded" required />
        <button className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600">Login</button>
      </form>
      {msg && <p className="mt-3 text-red-500">{msg}</p>}
    </div>
  );
}
