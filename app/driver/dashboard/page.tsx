"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";

export default function DriverDashboard() {
  const [isOnline, setIsOnline] = useState(false);
const [vehicleNumber, setVehicleNumber] = useState("");
const [vehicleModel, setVehicleModel] = useState("");
const [licenseNumber, setLicenseNumber] = useState("");
const [verificationStatus, setVerificationStatus] =
  useState("");

  const router = useRouter();

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "DRIVER") {
      router.replace("/passenger/dashboard");
    }

    fetch("/api/profile")
  .then((res) => res.json())
  .then((data) => {
    setVehicleNumber(data.driver?.vehicleNumber || "");
    setVehicleModel(data.driver?.vehicleModel || "");
    setLicenseNumber(data.driver?.licenseNumber || "");
    setVerificationStatus(
      data.driver?.verificationStatus || ""
    );
  });

  }, [router]);

  return (
    <main className="min-h-screen p-6">
      <h1 className="text-4xl font-bold mb-2">
        Driver Dashboard
      </h1>

      <p className="text-gray-400 mb-8">
       Manage ride requests and availability
  </p>

  <div className="border rounded-lg p-4 mb-6">
  <h2 className="text-xl font-semibold mb-3">
    Driver Information
  </h2>

  <p>
  <strong>Vehicle Number:</strong>{" "}
  {vehicleNumber}
  </p>

  <p>
  <strong>Vehicle Model:</strong>{" "}
  {vehicleModel}
  </p>

  <p>
  <strong>License Number:</strong>{" "}
  {licenseNumber}
  </p>

  <p>
  <strong>Verification Status:</strong>{" "}
  {verificationStatus}
  </p>
</div>

<p className="mb-6">
  Status:{" "}
        <span
          className={
            isOnline
              ? "font-semibold text-green-500"
              : "font-semibold text-red-500"
          }
        >
          {isOnline ? "Online" : "Offline"}
        </span>
      </p>

      <h2 className="text-2xl font-semibold mb-6">
        Available Ride Requests
      </h2>

      <div className="border rounded-lg p-4 mb-4">
        <p><strong>From:</strong> Main Gate</p>
        <p><strong>To:</strong> IIT Roorkee Hostel</p>
        <p><strong>Passengers:</strong> 2</p>

        <Button
          onClick={() => setIsOnline(!isOnline)}
        >
          {isOnline ? "Go Offline" : "Go Online"}
        </Button>
      </div>
    </main>
  );
}