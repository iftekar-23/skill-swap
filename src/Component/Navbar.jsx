import React, { useEffect, useState } from "react";

import AOS from "aos";
import "aos/dist/aos.css";
import { NavLink } from "react-router";
import logo from '../assets/Skill-swap-logo.png'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const activeLink =
    "text-white bg-blue-600 px-3 py-2 rounded-md font-medium transition";
  const normalLink =
    "text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md transition";

  return (
    <header
      className="bg-white shadow-md fixed top-0 left-0 w-full z-50"
      data-aos="fade-down"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
  
        <div className="flex items-center space-x-2">
          <img
            src={logo}
            className="w-8 h-8"
          />
          <span className="text-xl font-bold text-blue-600">SkillSwap</span>
        </div>

        <div className="hidden md:flex space-x-4 items-center">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? activeLink : normalLink)}
          >
            Home
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) => (isActive ? activeLink : normalLink)}
          >
            My Profile
          </NavLink>
        </div>

       
        <div className="hidden md:block">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md shadow-md transition-transform transform hover:scale-105">
            Login
          </button>
        </div>

  
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-md hover:bg-gray-100 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {menuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-800"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-800"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </nav>

    
      {menuOpen && (
        <div
          className="md:hidden bg-white border-t shadow-md"
          data-aos="fade-down"
        >
          <div className="flex flex-col space-y-2 px-4 py-3">
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? activeLink : normalLink)}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>

            <NavLink
              to="/profile"
              className={({ isActive }) => (isActive ? activeLink : normalLink)}
              onClick={() => setMenuOpen(false)}
            >
              My Profile
            </NavLink>

            <button
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md shadow-md transition-transform transform hover:scale-105"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
