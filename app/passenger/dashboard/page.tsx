import Input from "@/components/Input";
import Button from "@/components/Button";
export default function PassengerDashboard() {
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

    />

    <Input
      placeholder="Destination"

    />

    <Input
      placeholder="Number of Passengers"

    />

    <Button>
      Request Ride
    </Button>
  </div>
  </div>

      

     
    </main>
  );
}