import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="h-16 bg-white shadow flex items-center justify-between px-6">
      <h2 className="text-xl font-semibold">Admin Panel</h2>

      <div className="flex items-center gap-4">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>

        <span className="text-gray-600">Admin</span>
        <img
          src="https://i.pravatar.cc/40"
          className="rounded-full"
          alt="admin"
        />
      </div>
    </div>
  );
}

export default Navbar;