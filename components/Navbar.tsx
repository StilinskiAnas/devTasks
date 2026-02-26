import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import LogoutButton from "@/components/LogoutButton";

export default async function Navbar() {
    const session = await getServerSession(authOptions);
    
    return (
        <nav className="bg-white shadow-sm p-4 mb-8">
            <div className="max-w-4xl mx-auto flex justify-between items-center">
                <Link href="/" className="font-bold text-xl tracking-tight">DevTasks</Link>
                <div>
                    { session ? (
                        <div className="flex items-center gap-4">
                            <Link href="/dashboard" className="hover:text-blue-600">Dashboard</Link>
                            <LogoutButton/>
                        </div>
                    ) : (
                        <div>
                            <Link href="/login" className="bg-blue-600 text-white px-4 py-2 rounded-md">Login</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    )
        
}