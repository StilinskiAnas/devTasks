import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden pt-20 pb-20">
      {/* Decorative Cyan Orb */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan/20 rounded-full blur-[100px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-magenta/10 rounded-full blur-[120px] -z-10" />

      <div className="z-10 text-center max-w-4xl">
        <div className="inline-block px-4 py-1.5 mb-8 border border-cyan/30 rounded-none bg-cyan/5 text-cyan text-[10px] font-bold tracking-[0.3em] uppercase">
          SYSTEM_ACTIVE // STABLE_v1.0.4
        </div>

        <h1 className="text-6xl md:text-9xl font-black mb-6 leading-tight tracking-tighter">
          DEV
          <span className="text-cyan neon-text-cyan underline decoration-cyan/30 decoration-[12px] underline-offset-[16px]">
            TASKS
          </span>
        </h1>

        <p className="text-lg md:text-xl text-foreground/70 mb-12 font-mono max-w-xl mx-auto leading-relaxed border-l-4 border-cyan/20 pl-6 text-left sm:text-center">
          A <span className="text-foreground font-bold">BRUTALIST</span>{" "}
          WORKFLOW ENGINE. DEVELOPED FOR PRECISION. ENGINEERED FOR SPEED.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link
            href="/login"
            className="group relative px-10 py-5 bg-cyan text-background font-bold text-lg rounded-none shadow-[4px_4px_0px_#fff] hover:shadow-none hover:translate-x-1 hover:translate-y-1 hover:bg-white transition-all duration-300"
          >
            INITIALIZE SESSION
          </Link>

          <Link
            href="/login"
            className="group px-10 py-5 glass border border-white/10 text-foreground font-bold text-lg hover:border-magenta/50 hover:text-magenta transition-all duration-300"
          >
            GET STARTED
          </Link>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 font-mono text-[8px] tracking-[0.4em] text-foreground/20 uppercase tracking-widest hidden md:block">
        [ STABLE_BUILD // DEPLOYED ]
      </div>
    </main>
  );
}
