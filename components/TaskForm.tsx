"use client";

import { addTask } from "@/app/actions/task.actions";
import { useRef } from "react";
import toast from "react-hot-toast";

export default function TaskForm() {
  const ref = useRef<HTMLFormElement>(null);

  const action = async (formData: FormData) => {
    const result = await addTask(formData);

    if (!result.success) {
      toast.error(result.message ?? "PROTOCOL_ERROR: TASK_ADDITION_FAILED");
      return;
    }
    ref.current?.reset();
    toast.success("TASK_INJECTED_SUCCESSFULLY");
  };

  return (
    <form ref={ref} action={action} className="flex flex-col gap-4">
      <div className="relative">
        <input
          type="text"
          name="title"
          placeholder="DEFINE_TASK_SPECIFICATIONS..."
          className="w-full bg-white/5 border border-white/10 p-3 font-mono text-xs uppercase tracking-widest outline-none focus:border-cyan transition-all placeholder:text-white/10"
          required
        />
      </div>

      <button
        type="submit"
        className="group h-10 relative bg-cyan text-background font-black text-xs uppercase tracking-[0.2em] overflow-hidden hover:bg-white active:scale-95 transition-all"
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          CREATE_TASK
        </span>
      </button>
    </form>
  );
}
