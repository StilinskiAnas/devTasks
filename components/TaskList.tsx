"use client"

import { deleteTask, toggleTask } from "@/app/actions/task.actions";
import type { Task } from "@/app/generated/prisma";
import Link from "next/link";
import { useOptimistic } from "react";

export default function TaskList({ initialTasks }: { initialTasks: Task[]}) {
    const [optimisticTasks, addOptimisticTask] = useOptimistic(
        initialTasks,
        (state, { id, type }: { id: string; type: "toggle" | "delete"}) => {
            if (type === "delete") return state.filter((t) => t.id !== id);
            if (type === "toggle") return state.map((t) => t.id === id ? { ...t, completed: !t.completed } : t);
            return state;
        }
    );
    if (optimisticTasks.length === 0) return <p className="text-slate-500">No tasks yet.</p>
    return(
        <ul className="space-y-3">
      {optimisticTasks.map((task) => (
        <li key={task.id} className="flex items-center justify-between p-4 bg-white rounded-md shadow-sm border">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={async () => {
                    addOptimisticTask({ id: task.id, type: "toggle" });
                    const result = await toggleTask(task.id, task.completed);

                    if (!result.success) {
                        addOptimisticTask({ id: task.id, type: "toggle"})
                    }
              }}
              className="w-5 h-5 cursor-pointer"
            />
            <span className={task.completed ? "line-through text-slate-400" : "text-slate-800"}>
              {task.title}
            </span>
          </div>
          <div className="flex gap-3">
            <Link href={`/dashboard/tasks/${task.id}`} className="text-blue-500 text-sm hover:underline">View</Link>
            <button
              onClick={async () => {
                addOptimisticTask({ id: task.id, type: "delete" });

                const result = await deleteTask(task.id);
                if (!result.success) {
                    window.location.reload();
                }
              }}
              className="text-red-500 text-sm hover:underline"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
    )
    
}