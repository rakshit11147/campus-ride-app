"use client";
import { useState } from "react";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Navbar from "@/components/Navbar";
export default function RegisterPage() {
const [name, setName] = useState("");
const [mobile, setMobile] = useState("");
const [password, setPassword] = useState("");
const [role, setRole] = useState("Passenger");
  return (
    <>
    <Navbar/>
    <main className="min-h-screen flex items-center justify-center">
      <div className="w-96 space-y-4">
        <h1 className="text-3xl font-bold">Register</h1>

        <Input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}

        />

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
      
      <div>
        <label className="block mb-2 font-medium">
          Register As
        </label>
      
        <select 
         value={role}
         onChange={(e) => setRole(e.target.value)}
         className="w-full border p-2 rounded"
         >
          <option>Passenger</option>
          <option>Driver</option>
        </select>
      </div>

        <Button
        onClick={async () => {
          const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              name,
              mobile,
              password,
              role,
            }),
          });
      
          const data = await response.json();
      
          console.log(data);
        }}
        >
          Register
        </Button>
      </div>
    </main>
    </>
  );
}