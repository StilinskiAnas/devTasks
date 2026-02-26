import Link from "next/link";

export default function Home() {
    return (
    <div className="text-center py-20">
      <h1 className="text-5xl font-extrabold mb-6">Master Your Tasks</h1>
      <p className="text-xl text-slate-600 mb-8">A lightning-fast, modern task manager built with Next.js 14.</p>
      <Link href="/login" className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition">
        Get Started
      </Link>
    </div>
  );
}