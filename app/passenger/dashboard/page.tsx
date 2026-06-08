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
    <input
      type="text"
      placeholder="Pickup Location"
      className="w-full p-3 border rounded-lg"
    />

    <input
      type="text"
      placeholder="Destination"
      className="w-full p-3 border rounded-lg"
    />

    <input
      type="number"
      placeholder="Number of Passengers"
      className="w-full p-3 border rounded-lg"
    />

    <button className="bg-white text-black px-6 py-3 rounded-lg">
      Request Ride
    </button>
  </div>
  </div>

      

     
    </main>
  );
}