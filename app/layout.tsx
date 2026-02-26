import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata = {
  title: "DEV_TASKS // SYSTEM_ACTIVE",
  description: "High-Performance Workflow Orchestration.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">
        <Navbar />
        <main>{children}</main>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#0a0a0a",
              color: "#fff",
              borderRadius: "0px",
              border: "1px solid rgba(0, 240, 255, 0.2)",
              fontFamily: "monospace",
              textTransform: "uppercase",
              fontSize: "10px",
              letterSpacing: "0.1em",
              padding: "16px",
            },
          }}
        />
      </body>
    </html>
  );
}
