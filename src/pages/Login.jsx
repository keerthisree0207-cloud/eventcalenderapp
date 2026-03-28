import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getUsers } from "../utils/storage";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const handleLogin = () => {
    if (email === "admin@gmail.com" && password === "admin") {
      localStorage.setItem("currentUser", JSON.stringify({ email, role: "admin" }));
      nav("/dashboard");
      return;
    }

    const user = getUsers().find(u => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify({ ...user, role: "user" }));
      nav("/dashboard");
    } else alert("Invalid");
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>
        <input placeholder="Email" onChange={e=>setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />
        <button onClick={handleLogin}>Login</button>
        <p>New user? <Link to="/register">Register</Link></p>
      </div>
    </div>
  );
}