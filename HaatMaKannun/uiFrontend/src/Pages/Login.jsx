import { useState, useContext } from "react";
import api from "../utils/api";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const { login } = useContext(AuthContext);   // ✅ fixed function name
  const [email, setEmail] = useState("");      // ✅ should be email (not username)
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      console.log("Login response:", res.data);

      login(res.data.user, res.data.token); // ✅ attach token to user in context
      setMsg(`Welcome, ${res.data.user.username}`); // ✅ corrected username access
    } catch (err) {
      setMsg(err.response?.data?.error || "Login failed"); // ✅ backend sends `error`, not `msg`
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={handleLogin} className="flex flex-col gap-3">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="px-4 py-2 border rounded"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="px-4 py-2 border rounded"
          required
        />
        <button className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600">
          Login
        </button>
      </form>
      {msg && <p className="mt-3 text-red-500">{msg}</p>}
    </div>
  );
}
