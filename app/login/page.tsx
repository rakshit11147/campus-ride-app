import Button from "@/components/Button";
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

        <Button>
          Login
        </Button>
      </div>
    </main>
    </>
  );
}