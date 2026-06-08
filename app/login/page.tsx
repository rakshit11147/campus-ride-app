"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Navbar from "@/components/Navbar";
export default function LoginPage() {
const [mobile, setMobile] = useState("");
const [password, setPassword] = useState("");

const router = useRouter();
  return (
    <>
    <Navbar/>
    <main className="min-h-screen flex items-center justify-center">
      <div className="w-96 space-y-4">
        <h1 className="text-3xl font-bold">Login</h1>

        <Input
          type="Mobile Number"
          placeholder="Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}

        />

        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}

        />

        <Button
        onClick={async () => {
          const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              mobile,
              password,
            }),
          });
      
          const data = await response.json();
      
          if (data.success) {
            if (data.role === "PASSENGER") {
              router.push("/passenger/dashboard");
            } else {
              router.push("/driver/dashboard");
            }
          } else {
            alert(data.message);
          }
        }}
        >
          Login
        </Button>
      </div>
    </main>
    </>
  );
}