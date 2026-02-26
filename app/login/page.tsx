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
        if (!res.ok) toast.error(data.message ?? "Registration failed");

        toast.success("Registered! Now logging in...");
        setIsRegistering(false);
      }

      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        toast.error("Invalid credentials");
      } else {
        router.replace("/dashboard");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-20 p-6 bg-white border rounded-md shadow-sm">
      <h2 className="text-2xl font-bold mb-4">
        {isRegistering ? "Register" : "Login"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className="w-full p-2 border rounded"
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          required
          className="w-full p-2 border rounded"
        />
        <button
          disabled={isLoading}
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          {isLoading ? "Please wait..." : isRegistering ? "Sign Up" : "Sign In"}
        </button>
      </form>
      <button
        onClick={() => setIsRegistering(!isRegistering)}
        className="mt-4 text-sm text-blue-500 hover:underline"
        disabled={isLoading}
      >
        {isRegistering
          ? "Already have an account? Login"
          : "Need an account? Register"}
      </button>
    </div>
  );
}
