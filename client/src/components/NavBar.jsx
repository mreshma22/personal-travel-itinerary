import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext"; // ✅ Only if you have theme context

export default function NavBar() {
  const [open, setOpen] = useState(false);

  // ✅ Theme hook MUST be here, NOT inside JSX
  const { dark, setDark } = useTheme();

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-indigo-600 dark:text-indigo-300">
          Travel Planner
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 text-gray-700 dark:text-gray-200 font-medium">
          <Link to="/" className="hover:text-indigo-600">Home</Link>
          <Link to="/map" className="hover:text-indigo-600">Map</Link>
          <Link to="/restaurants" className="hover:text-indigo-600">Restaurants</Link>
          <Link to="/create-plan" className="hover:text-indigo-600">Create Plan</Link>
          <Link to="/itineraries" className="hover:text-indigo-600">My Itineraries</Link>
        </div>

        {/* ✅ Theme Toggle */}
        <button
          onClick={() => setDark(!dark)}
          className="px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 dark:text-white hidden md:block"
        >
          {dark ? "🌙 Dark" : "☀️ Light"}
        </button>

        {/* Desktop Login & Register */}
        <div className="hidden md:flex space-x-4">
          <Link 
            to="/login"
            className="px-4 py-2 rounded-lg border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white transition"
          >
            Login
          </Link>
          <Link 
            to="/register"
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
          >
            Register
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-gray-700 dark:text-gray-200"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <span className="text-3xl">&times;</span>
          ) : (
            <span className="text-3xl">&#9776;</span>
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-white dark:bg-gray-900 shadow-lg p-5 space-y-4 text-gray-700 dark:text-gray-200 font-medium">

          <Link to="/" className="block hover:text-indigo-600">Home</Link>
          <Link to="/map" className="block hover:text-indigo-600">Map</Link>
          <Link to="/restaurants" className="block hover:text-indigo-600">Restaurants</Link>
          <Link to="/create-plan" className="block hover:text-indigo-600">Create Plan</Link>
          <Link to="/itineraries" className="block hover:text-indigo-600">My Itineraries</Link>

          <hr />

          <Link to="/login" className="block hover:text-indigo-600">Login</Link>
          <Link to="/register" className="block hover:text-indigo-600">Register</Link>
        </div>
      )}
    </nav>
  );
}
