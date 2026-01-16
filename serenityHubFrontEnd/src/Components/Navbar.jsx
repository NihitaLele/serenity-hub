import { NavLink, Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-green-50 shadow-sm">

      <Link to="/" className="text-xl font-bold text-green-700">
        SerenityHub 🌿
      </Link>

<div className="flex items-center gap-4">
      <NavLink
        to="/register"
        className={({ isActive }) =>
          `px-4 py-1 rounded-full ${
            isActive
              ? "bg-green-700 text-white"
              : "bg-green-600 text-white hover:bg-green-700"
          }`
        }
      >
        Register
      </NavLink>

      <NavLink
        to="/login"
        className={({ isActive }) =>
          `px-4 py-1 rounded-full ${
            isActive
              ? "bg-green-700 text-white"
              : "bg-green-600 text-white hover:bg-green-700"
          }`
        }
      >
        Login
      </NavLink>
      </div>
    </nav>
    
  );
};

export default Navbar;
