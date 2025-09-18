import { useState } from "react";
import API, { getCurrentUser } from "../api";
import { useNavigate } from "react-router-dom";

export default function Login({ setUser }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await API.post("/token/", form);
    localStorage.setItem("token", res.data.access);

    const user = await getCurrentUser();
    setUser(user);

    navigate("/");
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <input placeholder="Username" onChange={(e) => setForm({ ...form, username: e.target.value })} />
      <input type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
