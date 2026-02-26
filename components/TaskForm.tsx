"use client"

import { addTask } from "@/app/actions/task.actions";
import { useRef } from "react"
import toast from "react-hot-toast";

export default function TaskForm() {
    const ref = useRef<HTMLFormElement>(null);

    const action = async (formData: FormData) =>{
        const result = await addTask(formData);
        
        if (!result.success) {
            toast.error(result.message ?? "Something went wrong");
            return;
        }
        ref.current?.reset();
        toast.success("Task added!");
    }

    return (
        <form ref={ref} action={action} className="flex gap-2 mb-8">
            <input type="text" name="title" placeholder="What needs to be done?" className="flex-1 border p-3 rounded-md shadow-sm" required />
            <button type="submit" className="bg-slate-900 text-white px-6 py-3 rounded-md hover:bg-slate-800">Add</button>
        </form>
    )
}