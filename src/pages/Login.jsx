// src/pages/Login.jsx
import { useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login, loading, error } = useAuthStore();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handle = async (e) => {
    e.preventDefault();
    await login(username, password);
    const user = useAuthStore.getState().user;
    if (user) navigate("/posts");
  };

  return (
    <form onSubmit={handle} className="max-w-md mx-auto mt-16 p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <input className="w-full border p-2 mb-2" placeholder="username" value={username} onChange={(e)=>setUsername(e.target.value)} />
      <input type="password" className="w-full border p-2 mb-4" placeholder="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
      <button className="bg-blue-500 text-white px-4 py-2 rounded" disabled={loading}>
        {loading ? "Loading..." : "Login"}
      </button>
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </form>
  );
};

export default Login;
