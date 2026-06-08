import Input from "@/components/Input";
import Navbar from "@/components/Navbar";
export default function LoginPage() {
  return (
    <>
    <Navbar/>
    <main className="min-h-screen flex items-center justify-center">
      <div className="w-96 space-y-4">
        <h1 className="text-3xl font-bold">Login</h1>

        <Input
          type="Mobile Number"
          placeholder="Mobile Number"

        />

        <Input
          type="password"
          placeholder="Password"

        />

        <button className="w-full bg-white text-black p-3 rounded-lg font-semibold hover:bg-gray-200 transition">
          Login
        </button>
      </div>
    </main>
    </>
  );
}