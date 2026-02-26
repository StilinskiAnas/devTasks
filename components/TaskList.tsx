"use client";

import { deleteTask, toggleTask } from "@/app/actions/task.actions";
import type { Task } from "@/app/generated/prisma";
import Link from "next/link";
import { useOptimistic, useTransition } from "react";

export default function TaskList({ initialTasks }: { initialTasks: Task[] }) {
  const [isPending, startTransition] = useTransition();
  const [optimisticTasks, addOptimisticTask] = useOptimistic(
    initialTasks,
    (state, { id, type }: { id: string; type: "toggle" | "delete" }) => {
      if (type === "delete") return state.filter((t) => t.id !== id);
      if (type === "toggle")
        return state.map((t) =>
          t.id === id ? { ...t, completed: !t.completed } : t,
        );
      return state;
    },
  );

  if (optimisticTasks.length === 0)
    return (
      <div className="glass p-12 text-center border-dashed border-white/10 mt-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/20 italic">
          QUEUE_EMPTY
        </p>
      </div>
    );

  return (
    <ul className="space-y-3 mt-4">
      {optimisticTasks.map((task, index) => (
        <li
          key={task.id}
          className={`group transition-all duration-300 relative overflow-hidden border border-white/5 hover:border-cyan/30 ${task.completed ? "bg-white/[0.01]" : "bg-white/[0.02]"}`}
        >
          {/* Animated accent on hover */}
          <div className="absolute top-0 left-0 w-1 h-0 group-hover:h-full bg-cyan transition-all duration-300" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 gap-4">
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <div className="relative flex-shrink-0 w-6 h-6 flex items-center justify-center">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => {
                    startTransition(async () => {
                      addOptimisticTask({ id: task.id, type: "toggle" });
                      const result = await toggleTask(task.id, task.completed);
                      if (!result.success)
                        addOptimisticTask({ id: task.id, type: "toggle" });
                    });
                  }}
                  className="appearance-none w-5 h-5 border-2 border-white/20 cursor-pointer checked:bg-cyan checked:border-cyan hover:border-cyan/50 transition-all rounded-none"
                />
                {task.completed && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-background text-[10px] font-black">
                    ✓
                  </div>
                )}
              </div>

              <div className="flex flex-col min-w-0 flex-1">
                <div className="font-mono text-[8px] text-foreground/20 uppercase tracking-widest hidden sm:block">
                  V{(index + 1).toString().padStart(2, "0")} // ID_
                  {task.id.slice(0, 4)}
                </div>
                <span
                  className={`text-base font-bold tracking-tight transition-all duration-300 break-words ${task.completed ? "line-through text-foreground/20 italic" : "text-foreground group-hover:text-cyan"}`}
                >
                  {task.title}
                </span>
              </div>
            </div>

            <div className="flex gap-6 items-center flex-shrink-0 justify-end">
              <Link
                href={`/dashboard/tasks/${task.id}`}
                className="text-[9px] font-mono font-bold text-foreground/30 hover:text-cyan uppercase tracking-widest transition-colors"
              >
                VIEW
              </Link>
              <button
                onClick={() => {
                  startTransition(async () => {
                    addOptimisticTask({ id: task.id, type: "delete" });
                    const result = await deleteTask(task.id);
                    if (!result.success) window.location.reload();
                  });
                }}
                className="text-[9px] font-mono font-bold text-foreground/20 hover:text-magenta uppercase tracking-widest transition-colors"
              >
                [ DELETE ]
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
