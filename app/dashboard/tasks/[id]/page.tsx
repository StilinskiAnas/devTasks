import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function TaskDetail({ params }: { params: { id: string } }) {
  const task = await prisma.task.findUnique({ where: { id: params.id } });

  if (!task) notFound();

  return (
    <div className="bg-white p-8 rounded-md shadow-sm border">
      <Link href="/dashboard" className="text-blue-500 mb-4 inline-block">&larr; Back</Link>
      <h1 className="text-2xl font-bold mb-2">Task Details</h1>
      <p className="text-lg">Title: {task.title}</p>
      <p>Status: {task.completed ? "Completed" : "Pending"}</p>
      <p className="text-slate-500 text-sm mt-4">Created: {task.createdAt.toLocaleString()}</p>
    </div>
  );
}