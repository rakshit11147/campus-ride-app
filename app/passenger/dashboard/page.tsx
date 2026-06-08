"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Input from "@/components/Input";
import Button from "@/components/Button";

export default function PassengerDashboard() {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [passengers, setPassengers] = useState("");

  const [ride, setRide] = useState<{
    pickup: string;
    destination: string;
    passengers: string;
  } | null>(null);

  const router = useRouter();

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "PASSENGER") {
      router.replace("/driver/dashboard");
    }
  }, [router]);

  return (
    <main className="min-h-screen p-6">
      <h1 className="text-4xl font-bold mb-6">
        Passenger Dashboard
      </h1>

      <p className="text-gray-400 mb-8">
        Book rides and track your campus travel
      </p>

      <div className="border rounded-lg p-8">
        <h2 className="text-2xl font-semibold mb-6">
          Book a Ride
        </h2>

        <div className="space-y-4">
          <Input
            placeholder="Pickup Location"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
          />

          <Input
            placeholder="Destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />

          <Input
            placeholder="Number of Passengers"
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
          />

          <Button
            onClick={() =>
              setRide({
                pickup,
                destination,
                passengers,
              })
            }
          >
            Request Ride
          </Button>

          <div className="mt-6 text-left">
            <h3 className="font-semibold mb-2">
              Ride Preview
            </h3>

            <p>Pickup: {pickup || "-"}</p>
            <p>Destination: {destination || "-"}</p>
            <p>Passengers: {passengers || "-"}</p>
          </div>

          {ride && (
            <div className="mt-6 border rounded-lg p-4">
              <h3 className="text-xl font-semibold mb-3">
                Requested Ride
              </h3>

              <p>
                <strong>From:</strong> {ride.pickup}
              </p>

              <p>
                <strong>To:</strong> {ride.destination}
              </p>

              <p>
                <strong>Passengers:</strong> {ride.passengers}
              </p>

              <p className="mt-2 text-yellow-500">
                Waiting for Driver
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}