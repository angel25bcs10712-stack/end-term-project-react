import { useState } from "react";
import { auth } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

 const signup = async () => {
  try {
    await createUserWithEmailAndPassword(auth, email, password);
    alert("Signup successful");
    navigate("/dashboard");
  } catch (error) {
    alert(error.message);
  }
};

const login = async () => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    alert("Login successful");
    navigate("/dashboard");
  } catch (error) {
    alert(error.message);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="card w-80 flex flex-col gap-3">
        <h2 className="text-xl font-bold text-center">StudySync</h2>

        <input className="input" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input className="input" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

        <button onClick={login} className="btn">Login</button>
        <button onClick={signup} className="btn">Signup</button>
      </div>
    </div>
  );
}