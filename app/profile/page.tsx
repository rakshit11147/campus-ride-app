"use client";

import { useEffect, useState } from "react";
import Input from "@/components/Input";
import Button from "@/components/Button";

export default function ProfilePage() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    fetch("/api/profile")
      .then((res) => res.json())
      .then((data) => {
        setName(data.name);
        setMobile(data.mobile);
        setRole(data.role);
      });
  }, []);

  async function updateProfile() {
    const response = await fetch(
      "/api/profile",
      {
        method: "PUT",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          name,
        }),
      }
    );

    const data = await response.json();

    if (data.id) {
      alert("Profile updated");
    }
  }

  return (
    <main className="min-h-screen p-6">
      <h1 className="text-4xl font-bold mb-6">
        Profile
      </h1>

      <div className="max-w-md space-y-4 border rounded-lg p-6">
        <Input
          placeholder="Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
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

        <Button onClick={updateProfile}>
          Update Profile
        </Button>
        <Button
        onClick={async () => {
       await fetch("/api/auth/logout", {
       method: "POST",
    });

    localStorage.removeItem("role");

    window.location.href = "/login";
    }}
    >
      Logout
    </Button>
      </div>
    </main>
  );
}