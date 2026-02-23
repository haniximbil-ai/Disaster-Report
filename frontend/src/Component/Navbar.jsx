import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center shadow">
      <h1 className="font-bold text-lg">Disaster System</h1>

      <div className="space-x-4">
        <Link to="/" className="hover:text-gray-200">
          Home
        </Link>
        <Link to="/admin" className="hover:text-gray-200">
          Login as Admin
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
