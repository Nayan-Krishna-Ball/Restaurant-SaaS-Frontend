import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center px-6 text-center">
      {/* HERO */}
      <div className="max-w-3xl mt-20">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800">
          🍔 Restaurant SaaS System
        </h1>

        <p className="text-gray-600 mt-6 text-lg">
          Manage QR Menus, Orders, Tables, Kitchen Operations, and Payments from
          one powerful dashboard.
        </p>

        <div className="flex gap-4 justify-center mt-8">
          <Link to="/signup">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
              Get Started
            </button>
          </Link>

          <Link to="/login">
            <button className="px-6 py-3 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 transition">
              Login
            </button>
          </Link>
        </div>
      </div>

      {/* FEATURES */}
      <div className="grid md:grid-cols-4 gap-6 mt-20 max-w-6xl">
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold">📱 QR Menu</h3>
          <p className="text-gray-500 mt-2">Scan & order instantly</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold">🛒 Live Orders</h3>
          <p className="text-gray-500 mt-2">Real-time tracking system</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold">🍽️ Tables</h3>
          <p className="text-gray-500 mt-2">Smart table management</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold">💳 Payments</h3>
          <p className="text-gray-500 mt-2">SSL + Cash support</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
