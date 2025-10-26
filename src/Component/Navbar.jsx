import React, { useContext, useEffect, useState } from "react";

import AOS from "aos";
import "aos/dist/aos.css";
import { Link, NavLink } from "react-router";
import logo from '../assets/Skill-swap-logo.png'
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useContext(AuthContext)

  const handleLogOut = () => {
    // console.log("user trying to LogOut");
    logout()
      .then(() => {
        toast.success('Successfully logout');
      })
      .catch((error) => {
        toast(error.message)
      });
  };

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


        <div className="hidden md:flex items-center space-x-4">
          {user && (
            <div className="relative group flex flex-col items-center">
              <img
                src={user.photoURL || 'https://via.placeholder.com/40'}
                alt={user.displayName || "User"}
                className="w-10 h-10 rounded-full border-2 border-blue-600 cursor-pointer"
              />
              {/* Tooltip below avatar */}
              <span className="absolute top-full mt-1 bg-gray-800 text-white text-xs font-medium px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {user.displayName || "User"}
              </span>
            </div>
          )}

          {user ? (
            <button onClick={handleLogOut} className="btn btn-primary px-6">
              LogOut
            </button>
          ) : (
            <Link
              to="/auth/login"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md shadow-md transition-transform transform hover:scale-105"
            >
              Login
            </Link>
          )}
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

            {user && (
              <div className="flex flex-col items-center mb-4 px-4 py-2 border-b">
                <img
                  src={user.photoURL || 'https://via.placeholder.com/40'}
                  alt={user.displayName || "User"}
                  className="w-10 h-10 rounded-full border-2 border-blue-600"
                />
                <span className="text-sm text-gray-700 mt-1">{user.displayName}</span>
              </div>
            )}



            {
              user ? (
                <button onClick={handleLogOut} className="btn btn-primary px-10 ">
                  LogOut
                </button>) :
                (<Link
                  to="/auth/login"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md shadow-md transition-transform transform hover:scale-105"
                >
                  Login
                </Link>)
            }
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
