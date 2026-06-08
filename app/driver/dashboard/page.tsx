export default function DriverDashboard() {
  return (
    <main className="min-h-screen p-6">
      <h1 className="text-4xl font-bold mb-2">
        Driver Dashboard
      </h1>

      <p className="text-gray-400 mb-8">
        Manage ride requests and availability
      </p>

      <div className="border rounded-lg p-8 text-center">
        <h2 className="text-2xl font-semibold mb-3">
          No Active Rides
        </h2>

        <p className="text-gray-400 mb-6">
          You are currently offline.
        </p>

        <button className="bg-white text-black px-6 py-3 rounded-lg">
          Go Online
        </button>
      </div>
    </main>
  );
}