import { useState } from "react";
import { db, auth } from "../firebase";
import { addDoc, collection } from "firebase/firestore";

export default function AddSession() {
  const [topic, setTopic] = useState("");
  const [time, setTime] = useState(0);
  const [attempted, setAttempted] = useState(0);
  const [correct, setCorrect] = useState(0);

  const addSession = async () => {
    if (!topic) return;

    await addDoc(collection(db, "sessions"), {
        topic,
      timeSpent: Number(time),
      problemsAttempted: Number(attempted),
      correctAnswers: Number(correct),
      userId: auth.currentUser.uid,
      date: new Date(),
    });
  };

  return (
    <div className="flex flex-col gap-2">
      <input className="input" placeholder="Topic" onChange={(e) => setTopic(e.target.value)} />
      <input className="input" placeholder="Time" onChange={(e) => setTime(e.target.value)} />
      <input className="input" placeholder="Attempted" onChange={(e) => setAttempted(e.target.value)} />
      <input className="input" placeholder="Correct" onChange={(e) => setCorrect(e.target.value)} />
      <button onClick={addSession} className="btn">Add Session</button>
    </div>
  );
}