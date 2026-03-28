import { useState } from "react";
import { saveUser } from "../utils/storage";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [user, setUser] = useState({});
  const nav = useNavigate();

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Register</h2>
        <input placeholder="Email" onChange={e=>setUser({...user,email:e.target.value})}/>
        <input type="password" placeholder="Password" onChange={e=>setUser({...user,password:e.target.value})}/>
        <button onClick={() => {saveUser(user); nav("/");}}>Register</button>
      </div>
    </div>
  );
}