import { useState } from "react";
import { db, auth } from "../firebase";
import { addDoc, collection } from "firebase/firestore";

export default function AddTask() {
  const [task, setTask] = useState("");

  const addTask = async () => {
    if (!task) return;

    await addDoc(collection(db, "tasks"), {
      title: task,
      completed: false,
      userId: auth.currentUser.uid,
      date: new Date(),
    });

    setTask("");
  };
   return (
    <div className="flex gap-2">
      <input className="input" value={task} onChange={(e) => setTask(e.target.value)} />
      <button onClick={addTask} className="btn">Add</button>
    </div>
  );
}