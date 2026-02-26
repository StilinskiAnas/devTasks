import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function TaskDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const task = await prisma.task.findUnique({ where: { id } });

  if (!task) notFound();

  return (
    <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto min-h-screen">
      <Link
        href="/dashboard"
        className="text-[10px] font-mono font-bold text-cyan/60 hover:text-cyan mb-12 inline-flex items-center gap-2 uppercase tracking-widest transition-all"
      >
        {"<< "} RETURN_TO_DASHBOARD
      </Link>

      <div className="glass p-12 relative overflow-hidden border-t-4 border-t-cyan">
        <div className="absolute top-0 right-0 p-6 font-mono text-[8px] text-white/5 uppercase tracking-[0.4em] pointer-events-none">
          SYSTEM_RECORD // ID_{task.id.slice(0, 8)}
        </div>

        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div
              className={`w-2 h-2 ${task.completed ? "bg-cyan animate-pulse" : "bg-magenta opacity-50"}`}
            />
            <span className="font-mono text-[10px] text-foreground/40 uppercase tracking-widest">
              STATUS:{" "}
              <span className={task.completed ? "text-cyan" : "text-magenta"}>
                {task.completed ? "COMPLETE" : "IN_PROGRESS"}
              </span>
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-4 break-words leading-tight">
            {task.title}
          </h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-white/5 pt-12">
          <div>
            <h3 className="text-[10px] font-bold text-cyan uppercase tracking-widest mb-4">
              Metatdata_Specs
            </h3>
            <div className="space-y-4 font-mono text-[10px] uppercase tracking-widest">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="opacity-40">Created_At</span>
                <span>
                  {task.createdAt.toLocaleDateString()} //{" "}
                  {task.createdAt.toLocaleTimeString()}
                </span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="opacity-40">Updated_At</span>
                <span>{task.updatedAt.toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <div className="bg-white/[0.02] border border-white/5 p-6 space-y-4">
            <p className="font-mono text-[8px] text-foreground/20 leading-relaxed uppercase">
              // WARNING: This record is synchronized across the distributed
              task cluster. Unauthorized modification may cause state
              divergence. Ensure all edge nodes are active before commit.
            </p>
          </div>
        </div>

        <div className="mt-12 flex justify-end">
          <Link
            href="/dashboard"
            className="px-8 py-3 bg-white/5 border border-white/10 hover:border-cyan hover:text-cyan font-mono text-[10px] font-bold uppercase tracking-widest transition-all"
          >
            EDIT_RECORD
          </Link>
        </div>
      </div>
    </div>
  );
}
