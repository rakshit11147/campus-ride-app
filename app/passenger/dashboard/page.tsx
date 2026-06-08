export default function PassengerDashboard() {
  return (
    <main className="min-h-screen p-6">
      <h1 className="text-4xl font-bold mb-6">
        Passenger Dashboard
      </h1>

      <p className="text-gray-400 mb-8">
        Book rides and track your campus travel
      </p>

      <div className="border rounded-lg p-8 text-center">
       <h2 className="text-2xl font-semibold mb-3">
         No Rides Yet
       </h2>

      <p className="text-gray-400 mb-6">
        Book your first campus ride to get started.
      </p>

      <button className="bg-white text-black px-6 py-3 rounded-lg">
        Book New Ride
      </button>
    </div>

      

     
    </main>
  );
}