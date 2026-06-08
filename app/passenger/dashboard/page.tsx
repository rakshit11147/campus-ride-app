export default function PassengerDashboard() {
  return (
    <main className="min-h-screen p-6">
      <h1 className="text-4xl font-bold mb-6">
        Passenger Dashboard
      </h1>

      <p className="text-gray-400 mb-8">
        Book rides and track your campus travel
      </p>

      <div className="border p-4 rounded-lg">
        <p>No rides booked yet.</p>

      <button className="bg-white text-black px-6 py-2 rounded-lg mb-6">
        Book New Ride
      </button>
      </div>
    </main>
  );
}