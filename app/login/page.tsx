"use client";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const [isRegistering, setIsRegistering] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const formData = new FormData(e.currentTarget);
      const email = (formData.get("email") as string).trim();
      const password = (formData.get("password") as string).trim();

      if (typeof email !== "string" || typeof password !== "string") {
        toast.error("Invalid form data");
        return;
      }

      if (isRegistering) {
        const res = await fetch("/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, name: email.split("@")[0] }),
        });

        let data: { message?: string } = {};
        try {
          data = await res.json();
        } catch {}
        if (!res.ok) {
          toast.error(data.message ?? "Registration failed");
          return;
        }

        toast.success("Successfully registered! You can now login.");
        setIsRegistering(false);
      } else {
        const res = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        if (res?.error) {
          toast.error("Invalid credentials");
        } else {
          toast.success("Access Granted.");
          router.push("/dashboard");
          router.refresh();
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-cyan/5 blur-[150px] pointer-events-none" />

      <div className="w-full max-w-sm glass border border-white/10 relative z-10 p-10 overflow-hidden shadow-[12px_12px_0px_#000]">
        <div className="mb-10 text-center animate-pulse">
          <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-2">
            {isRegistering ? "REGISTER" : "LOGIN"}
          </h2>
          <p className="text-[10px] font-mono text-foreground/40 uppercase tracking-widest">
            {isRegistering ? "CREATE_A_SESSION" : "VERIFY_IDENTITY_PROTOCOL"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <label className="text-[10px] font-bold text-cyan uppercase tracking-widest mb-2 block">
              Email / Username
            </label>
            <input
              name="email"
              type="email"
              placeholder="USER@DEV.TASKS"
              required
              className="w-full p-3 bg-white/5 border border-white/10 rounded-none focus:border-cyan transition-all outline-none font-mono text-xs placeholder:text-white/10"
            />
          </div>

          <div className="relative">
            <label className="text-[10px] font-bold text-magenta uppercase tracking-widest mb-2 block">
              Token / Password
            </label>
            <input
              name="password"
              type="password"
              placeholder="********"
              required
              className="w-full p-3 bg-white/5 border border-white/10 rounded-none focus:border-magenta transition-all outline-none font-mono text-xs placeholder:text-white/10"
            />
          </div>

          <button
            disabled={isLoading}
            className="group w-full relative h-12 bg-cyan text-background font-black uppercase tracking-[0.2em] hover:bg-white transition-all active:translate-y-px overflow-hidden text-xs"
          >
            <span className="relative z-10">
              {isLoading ? "WAITING..." : isRegistering ? "REGISTER" : "LOGIN"}
            </span>
          </button>
        </form>

        <div className="mt-8 pt-4 border-t border-white/5 flex flex-col items-center gap-4">
          <button
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-[10px] font-mono font-bold text-foreground/40 hover:text-cyan transition-colors uppercase tracking-widest"
            disabled={isLoading}
          >
            {isRegistering ? "> LOGIN_EXISTING_USER" : "> REGISTER_NEW_USER"}
          </button>
        </div>
      </div>
    </div>
  );
}
