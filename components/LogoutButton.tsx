"use client";
import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="text-white/40 hover:text-magenta font-mono text-[9px] tracking-[0.2em] font-bold uppercase transition-all duration-300"
    >
      [ LOGOUT ]
    </button>
  );
}
