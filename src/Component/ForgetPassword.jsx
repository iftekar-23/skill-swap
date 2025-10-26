import React, { useRef, useEffect, useContext } from "react";
import { useLocation } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";

const ForgetPassword = () => {
  const { resetPassword } = useContext(AuthContext);
  const emailRef = useRef();
  const location = useLocation();


  useEffect(() => {
    if (location.state?.email) {
      emailRef.current.value = location.state.email;
    }
  }, [location.state]);

  const handleReset = (e) => {
    e.preventDefault();
    const email = emailRef.current.value;

    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    resetPassword(email)
      .then(() => {
        toast.success("Password reset email sent!");
       
        window.open("https://mail.google.com", "_blank");
      })
      .catch((err) => {
        toast.error(err.message);
      });
  };

  return (
    <div className="flex justify-center min-h-screen items-center bg-gray-50">
      <div className="card bg-white w-full max-w-sm shadow-2xl p-6 rounded-xl">
        <h2 className="text-2xl text-blue-700 font-semibold text-center mb-4">
          Reset Your Password
        </h2>
        <form onSubmit={handleReset} className="space-y-4">
          <label className="label text-blue-700 font-medium">Email</label>
          <input
            type="email"
            ref={emailRef}
            placeholder="Enter your email"
            className="input w-full border  border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            required
          />
          <button
            type="submit"
            className="btn btn-primary w-full mt-4 py-2 rounded-lg"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgetPassword;
