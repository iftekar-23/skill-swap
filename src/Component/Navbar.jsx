import React, { useContext, useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link, NavLink } from "react-router";
import logo from '../assets/Skill-swap-logo.png'
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);

  const handleLogOut = () => {
    logout()
      .then(() => toast.success('Successfully logout'))
      .catch((error) => toast(error.message));
  };

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const activeLink =
    "text-white bg-blue-600 px-4 py-2 rounded-lg font-medium transition";
  const normalLink =
    "text-gray-800 hover:text-blue-600 px-4 py-2 rounded-lg transition";

  return (
    <header className="bg-blue-500/90 backdrop-blur-md shadow-md sticky top-0 left-0 w-full z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src={logo} className="w-10 h-10" />
          <span className="text-xl font-bold text-white">SkillSwap</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-6 items-center font-semibold">
          <NavLink to="/" end className={({ isActive }) => isActive ? activeLink : normalLink}>
            Home
          </NavLink>

          <NavLink to="/all-items" className={({ isActive }) => isActive ? activeLink : normalLink}>
            All Items
          </NavLink>

          <NavLink to="/about" className={({ isActive }) => isActive ? activeLink : normalLink}>
            About Us
          </NavLink>

          <NavLink to="/contact" className={({ isActive }) => isActive ? activeLink : normalLink}>
            Contact
          </NavLink>

          {/* Login/Register (Before Login) */}
          {!user && (
            <NavLink to="/auth/login" className={({ isActive }) => isActive ? activeLink : normalLink}>
              Login / Register
            </NavLink>
          )}

          {/* Profile Route (Private Route show only if logged in) */}
          {user && (
            <NavLink to="/profile" className={({ isActive }) => isActive ? activeLink : normalLink}>
              My Profile
            </NavLink>
          )}
        </div>

        {/* Right side: Avatar and Logout */}
        <div className="hidden md:flex items-center space-x-4">
          {user && (
            <div className="relative group flex flex-col items-center">
              <img
                src={user.photoURL || "https://via.placeholder.com/40"}
                className="w-10 h-10 rounded-full border-2 border-white cursor-pointer"
                alt=""
              />
              <span className="absolute top-full mt-1 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
                {user.displayName || "User"}
              </span>
            </div>
          )}

          {user ? (
            <button onClick={handleLogOut} className="bg-white text-blue-600 px-4 py-2 rounded-lg shadow-md hover:bg-gray-100">
              Logout
            </button>
          ) : null}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 rounded-md bg-white">
            {menuOpen ? "✖" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg py-4 px-5 space-y-3">
          <NavLink to="/" end className={({ isActive }) => isActive ? activeLink : normalLink} onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>

          <NavLink to="/all-items" className={({ isActive }) => isActive ? activeLink : normalLink} onClick={() => setMenuOpen(false)}>
            All Items
          </NavLink>

          <NavLink to="/about" className={({ isActive }) => isActive ? activeLink : normalLink} onClick={() => setMenuOpen(false)}>
            About Us
          </NavLink>

          <NavLink to="/contact" className={({ isActive }) => isActive ? activeLink : normalLink} onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>

          {user && (
            <NavLink to="/profile" className={({ isActive }) => isActive ? activeLink : normalLink} onClick={() => setMenuOpen(false)}>
              My Profile
            </NavLink>
          )}

          {!user && (
            <Link to="/auth/login" className={normalLink} onClick={() => setMenuOpen(false)}>
              Login / Register
            </Link>
          )}

          {user && (
            <button onClick={handleLogOut} className="w-full bg-blue-600 text-white py-2 rounded-lg">
              Logout
            </button>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
