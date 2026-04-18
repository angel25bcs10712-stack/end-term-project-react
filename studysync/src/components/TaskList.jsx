import { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import { collection, query, where, onSnapshot, deleteDoc, doc } from "firebase/firestore";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "tasks"), where("userId", "==", auth.currentUser.uid));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setTasks(snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    });

    return () => unsubscribe();
  }, []);
  const deleteTask = async (id) => {
    await deleteDoc(doc(db, "tasks", id));
  };

  if (!tasks.length) return <p className="mt-2">No tasks yet</p>;

  return (
    <div className="mt-3 space-y-2">
      {tasks.map((t) => (
        <div key={t.id} className="flex justify-between items-center bg-gray-50 dark:bg-gray-700 p-2 rounded-lg">
          <span>{t.title}</span>
          <button onClick={() => deleteTask(t.id)} className="text-red-500">❌</button>
        </div>
      ))}
    </div>
  );
}