import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();


  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg font-semibold text-blue-600">Loading...</p>
      </div>
    );
  }


  if (user) {
    return children;
  }


  return <Navigate to="/auth/login" state={{ from: location.pathname }} replace />;
};

export default PrivateRoute;
