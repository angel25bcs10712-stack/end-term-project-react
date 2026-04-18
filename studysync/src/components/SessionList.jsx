import { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

export default function SessionList({ setSessions }) {
  const [sessions, setLocal] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const q = query(
        collection(db, "sessions"),
        where("userId", "==", auth.currentUser.uid)
      );
      const data = await getDocs(q);
      const arr = data.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
      setLocal(arr);
      setSessions(arr);
    };
    fetch();
  }, []);

  return (
    <div>
      {sessions.map((s) => (
        <div key={s.id}>{s.topic}</div>
      ))}
    </div>
  );
}
