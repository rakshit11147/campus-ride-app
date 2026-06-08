import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <>
    <Navbar /> 
    <main className="min-h-screen flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-5xl font-bold mb-4">
        Campus Ride Platform
      </h1>

      <p className="text-gray-400 mb-8 max-w-xl">
        A real-time campus ride sharing platform connecting passengers and drivers.
      </p>

      <div className="flex gap-4">
        <Link
          href="/login"
          className="bg-white text-black px-6 py-3 rounded-lg"
        >
          Login
        </Link>

        <Link
          href="/register"
          className="border px-6 py-3 rounded-lg"
        >
          Register
        </Link>
      </div>
    </main>
    </>
  );
}