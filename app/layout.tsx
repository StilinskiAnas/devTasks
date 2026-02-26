import { Inter } from "next/font/google"
import { Toaster } from "react-hot-toast"
import Navbar from "@/components/Navbar"
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "DevTasks | Minimal Task Manager",
  description: "Modern Next.js Task Manager built with App Router",
}

export default function RootLayout({ children }: { children: React.ReactNode}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 text-slate-900`}>
        <Navbar/>
        <main className="max-w-4xl mx-auto p-4">{children}</main>
        <Toaster position="bottom-right"/>
      </body>
    </html>
  )
}