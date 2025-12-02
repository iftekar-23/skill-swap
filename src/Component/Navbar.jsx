import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import AOS from "aos";
import "aos/dist/aos.css";
import logo from "../assets/Skill-swap-logo.png";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);

  const handleLogOut = () => {
    logout()
      .then(() => toast.success("Successfully logout"))
      .catch((error) => toast.error(error.message));
  };

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const navLinkClass = (isActive) =>
    isActive
      ? "text-white bg-blue-600 px-4 py-2 rounded-lg font-medium transition"
      : "text-gray-800 hover:text-blue-600 px-4 py-2 rounded-lg transition";

  return (
    <header className="bg-white shadow-md sticky top-0 left-0 w-full z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src={logo} alt="Logo" className="w-10 h-10" />
          <span className="text-xl font-bold text-blue-600">SkillSwap</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8 font-medium">
          <div className="flex space-x-6">
            <NavLink to="/" end className={({ isActive }) => navLinkClass(isActive)}>
              Home
            </NavLink>
            <NavLink to="/all-items" className={({ isActive }) => navLinkClass(isActive)}>
              All Items
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => navLinkClass(isActive)}>
              About Us
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => navLinkClass(isActive)}>
              Contact
            </NavLink>
          </div>

          <div className="flex items-center space-x-4">
            {!user && (
              <NavLink to="/auth/login" className={({ isActive }) => navLinkClass(isActive)}>
                Login / Register
              </NavLink>
            )}
            {user && (
              <>
                <NavLink to="/profile" className={({ isActive }) => navLinkClass(isActive)}>
                  My Profile
                </NavLink>
                <button
                  onClick={handleLogOut}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-md bg-blue-600 text-white text-lg font-bold"
          >
            {menuOpen ? "✖" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg px-5 py-4 flex flex-col gap-3">
          <NavLink to="/" end className={({ isActive }) => navLinkClass(isActive)} onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/all-items" className={({ isActive }) => navLinkClass(isActive)} onClick={() => setMenuOpen(false)}>
            All Items
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => navLinkClass(isActive)} onClick={() => setMenuOpen(false)}>
            About Us
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => navLinkClass(isActive)} onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>

          <div className="mt-2 border-t border-gray-200 pt-3 flex flex-col gap-2">
            {!user && (
              <NavLink to="/auth/login" className={navLinkClass(false)} onClick={() => setMenuOpen(false)}>
                Login / Register
              </NavLink>
            )}
            {user && (
              <>
                <NavLink to="/profile" className={navLinkClass(false)} onClick={() => setMenuOpen(false)}>
                  My Profile
                </NavLink>
                <button
                  onClick={handleLogOut}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
