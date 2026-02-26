"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { taskSchema } from "@/lib/validations";
import { revalidatePath, revalidateTag } from "next/cache";

async function requireUser() {
    const session = await getServerSession(authOptions);
    if(!session?.user?.id) return null;
    return session.user.id;
}
export async function addTask(formData: FormData){
    const userId = await requireUser();
    if (!userId) return { success: false, message: "Unauthorized"};
    

    const title = formData.get("title") as string;
    const parsed = taskSchema.safeParse({ title });

    if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message};

    await prisma.task.create({
        data: { title, userId },
    });

    revalidateTag("tasks", "page");
    return { success: true };
}

export async function toggleTask(id: string, completed: boolean){
    const userId = await requireUser();
    if (!userId) return { success: false, message: "Unauthorized"};

    await prisma.task.update({
        where: { id, userId },
        data: { completed: !completed }
    });
    revalidateTag("tasks", "page");
    return { success: true };
}

export async function deleteTask(id: string){
    const userId = await requireUser();
    if (!userId) return { success: false, message: "Unauthorized"};

    await prisma.task.delete({ where: { id, userId }});
    revalidateTag("tasks", "page");
    return { success: true };
}
