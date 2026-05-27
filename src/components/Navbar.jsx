//

import { Link } from "react-router-dom";
import { isAuthenticated, logout } from "../utils/auth";

export default function Navbar() {
  const auth = isAuthenticated();

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      {/* LEFT */}
      <div className="text-xl font-bold text-gray-800">🍔 Restaurant SaaS</div>

      {/* CENTER LINKS */}
      <div className="flex gap-5 text-gray-600">
        <Link to="/">Home</Link>

        {auth && (
          <>
            <Link to="/orders">Orders</Link>
            <Link to="/tables">Tables</Link>
            <Link to="/category">Category</Link>
            <Link to="/menu">Menu</Link>
            <Link to="/kitchen">Kitchen</Link>
          </>
        )}
      </div>

      {/* RIGHT */}
      <div>
        {!auth ? (
          <div className="flex gap-3">
            <Link
              to="/login"
              className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 bg-blue-500 text-white rounded-lg"
            >
              Signup
            </Link>
          </div>
        ) : (
          <button
            onClick={logout}
            className="px-4 py-2 bg-red-500 text-white rounded-lg cursor-pointer"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
