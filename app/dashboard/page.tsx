import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";

export const metadata = { title: "Dashboard | DevTasks" };

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  const tasks = await prisma.task.findMany({
    where: { userId: session?.user?.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="pt-24 pb-12 px-6 max-w-5xl mx-auto min-h-screen">
      <header className="mb-12 border-l-4 border-cyan pl-6">
        <h1 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter mb-2">
          WELCOME,{" "}
          <span className="text-cyan">{session?.user?.name || "Dev"}</span>
        </h1>
        <p className="font-mono text-[10px] text-foreground/40 uppercase tracking-[0.2em]">
          ACTIVE_TASKS // <span className="text-cyan">{tasks.length}</span>{" "}
          ENROLLED
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-4 sticky top-24">
          <div className="glass p-8 border border-white/5">
            <h2 className="text-sm font-black uppercase mb-6 flex items-center gap-2">
              <span className="text-cyan opacity-40">01</span> ADD_TASK
            </h2>
            <TaskForm />
          </div>
        </div>

        <div className="md:col-span-8">
          <div className="flex justify-between items-end mb-4 border-b border-white/5 pb-4">
            <h2 className="text-xl font-black uppercase italic tracking-tight">
              TASK_QUEUE
            </h2>
          </div>

          <Suspense
            fallback={
              <div className="p-10 text-center animate-pulse">
                <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/20 italic">
                  SYNCING_QUEUE...
                </p>
              </div>
            }
          >
            <TaskList initialTasks={tasks} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
