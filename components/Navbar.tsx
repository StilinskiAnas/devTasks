import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import LogoutButton from "@/components/LogoutButton";

export default async function Navbar() {
  const session = await getServerSession(authOptions);

  return (
    <nav className="fixed top-0 left-0 right-0 z-[60] glass border-b border-white/5 h-16 flex items-center">
      <div className="w-full px-6 flex justify-between items-center max-w-6xl mx-auto">
        <Link
          href="/"
          className="font-display font-black text-xl tracking-tighter flex items-center gap-2 group"
        >
          <div className="w-4 h-4 bg-cyan group-hover:bg-magenta transition-colors duration-500" />
          <span>
            DEV
            <span className="text-cyan group-hover:text-magenta transition-colors">
              _TASKS
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-4">
          {session ? (
            <div className="flex items-center gap-6">
              <Link
                href="/dashboard"
                className="text-[10px] font-mono font-bold text-cyan border border-cyan/30 px-3 py-1.5 hover:bg-cyan/10 transition-all uppercase tracking-widest"
              >
                DASHBOARD
              </Link>
              <LogoutButton />
            </div>
          ) : (
            <Link
              href="/login"
              className="bg-cyan text-background px-5 py-2 font-bold text-[10px] uppercase tracking-[0.2em] shadow-[2px_2px_0px_#fff] hover:shadow-none hover:translate-x-px hover:translate-y-px transition-all"
            >
              LOGIN
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
