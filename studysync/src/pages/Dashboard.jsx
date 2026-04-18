import { useState } from "react";
import AddTask from "../components/AddTask";
import TaskList from "../components/TaskList";
import AddSession from "../components/AddSession";

export default function Dashboard() {
  const [totalTime] = useState(0);
  const [accuracy] = useState(0);

  return (
    <div className="min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6">📊 StudySync Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="mb-3 font-semibold">Tasks</h2>
          <AddTask />
          <TaskList />
        </div>
         <div className="card">
          <h2 className="mb-3 font-semibold">Sessions</h2>
          <AddSession />
        </div>
      </div>
    </div>
  );
}