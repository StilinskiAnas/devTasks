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
        <div>
            <h1 className="text-3xl font-bold mb-8">Welcome, {session?.user?.name || 'Dev'}</h1>
            <TaskForm />
            <Suspense fallback={<p>Loading tasks...</p>}>
                <TaskList initialTasks={tasks}/>
            </Suspense>
        </div>
    )
}