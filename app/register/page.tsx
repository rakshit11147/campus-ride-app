import Navbar from "@/components/Navbar";
export default function RegisterPage() {
  return (
    <>
    <Navbar/>
    <main className="min-h-screen flex items-center justify-center">
      <div className="w-96 space-y-4">
        <h1 className="text-3xl font-bold">Register</h1>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full border p-2 rounded"
        />

        <input
          type="Mobile Number"
          placeholder="Mobile Number"
          className="w-full border p-2 rounded"
        />
        
        <input
        type="password"
        placeholder="Password"
        className="w-full border p-2 rounded"
      />
      
      <div>
        <label className="block mb-2 font-medium">
          Register As
        </label>
      
        <select className="w-full border p-2 rounded">
          <option>Passenger</option>
          <option>Driver</option>
        </select>
      </div>

        <button className="w-full bg-white text-black p-3 rounded-lg font-semibold hover:bg-gray-200 transition">
          Register
        </button>
      </div>
    </main>
    </>
  );
}