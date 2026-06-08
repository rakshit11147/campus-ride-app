import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-6 border-b">
    <Link 
       href="/" 
       className="text-xl font-bold">
        Campus Ride
      </Link>

      <div className="flex gap-4">
        <Link href="/">Home</Link>
        <Link href="/profile">Profile</Link>
        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
        <Link href="/passenger/dashboard">Passenger</Link>
        <Link href="/driver/dashboard">Driver</Link>
      </div>
    </nav>
  );
}