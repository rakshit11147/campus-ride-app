"use client";

import { useState } from "react";
import Input from "@/components/Input";
import Button from "@/components/Button";

export default function ProfilePage() {
  const [name, setName] = useState("");
  const [mobile] = useState("");
  const [role] = useState("");

  return (
    <main className="min-h-screen p-6">
      <h1 className="text-4xl font-bold mb-6">
        Profile
      </h1>

      <div className="max-w-md space-y-4 border rounded-lg p-6">
        <Input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Input
          placeholder="Mobile Number"
          value={mobile}
          readOnly
        />

        <Input
          placeholder="Role"
          value={role}
          readOnly
        />

        <Button
          onClick={() => {
            alert("Profile updated");
          }}
          >
          Update Profile
        </Button>
      </div>
    </main>
  );
}