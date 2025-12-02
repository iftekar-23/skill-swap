import React from "react";
import { useNavigate } from "react-router";

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 px-4">
      {/* Error Code */}
      <h1 className="text-9xl font-extrabold text-blue-600 mb-6 animate-bounce">
        404
      </h1>

      {/* Error Message */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 text-center">
        Oops! Page Not Found
      </h2>
      <p className="text-gray-600 text-center mb-8 max-w-md">
        The page you are looking for doesn’t exist or an unexpected error occurred.
        Let’s get you back to the homepage.
      </p>

      {/* Home Button */}
      <button
        onClick={() => navigate("/")}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md font-semibold transition-all duration-300"
      >
        Go to Home
      </button>
    </div>
  );
};

export default ErrorPage;
