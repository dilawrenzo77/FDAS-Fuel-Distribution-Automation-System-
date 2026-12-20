import Image from "next/image";
import Navbar from "./component/Navbar";
import Dashboard from "./pages/dashboard";

export default function Home() {
  return (
    <main className="bg-white/50 w-screen min-h-screen flex flex-col overflow-x-hidden">
      {/* Navbar */}
      <Navbar />

      {/* Body */}
      <div className="p-2 primary flex-1">
        <Dashboard />
      </div>
    </main>
  );
}
