import React from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 px-5 py-16 flex justify-center items-center">
      
      <div className="max-w-6xl w-full bg-white/40 backdrop-blur-lg shadow-2xl rounded-3xl p-10 border border-white/30">

        {/* Heading */}
        <h1 className="text-4xl font-extrabold text-center text-indigo-700 mb-3">
          Contact Us
        </h1>
        <p className="text-center text-gray-700 mb-10 max-w-2xl mx-auto">
          We'd love to hear from you! Whether you have a question, need help, or want to share feedback — feel free to reach out.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Left Section - Info */}
          <div className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-md border border-white/20">
            <h2 className="text-2xl font-bold text-indigo-600 mb-6">Get in Touch</h2>

            <div className="space-y-5">

              <div className="flex items-center space-x-4">
                <Mail className="text-indigo-600" size={28} />
                <div>
                  <p className="text-lg font-semibold text-gray-800">Email</p>
                  <p className="text-gray-600">support@skillswap.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <Phone className="text-indigo-600" size={28} />
                <div>
                  <p className="text-lg font-semibold text-gray-800">Phone</p>
                  <p className="text-gray-600">+880 1234-567890</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <MapPin className="text-indigo-600" size={28} />
                <div>
                  <p className="text-lg font-semibold text-gray-800">Location</p>
                  <p className="text-gray-600">Dhaka, Bangladesh</p>
                </div>
              </div>

            </div>

            <div className="mt-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Office Hours</h3>
              <p className="text-gray-600">Saturday – Thursday</p>
              <p className="text-gray-600">10:00 AM – 6:00 PM</p>
            </div>

          </div>

          {/* Right Section - Form */}
          <form className="bg-white/80 backdrop-blur-sm p-8 shadow-lg rounded-2xl border border-white/20">

            <h2 className="text-2xl font-bold text-indigo-600 mb-6">Send a Message</h2>

            <div className="mb-4">
              <label className="block font-semibold text-gray-700 mb-1">Your Name</label>
              <input
                type="text"
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
                placeholder="Enter your name"
              />
            </div>

            <div className="mb-4">
              <label className="block font-semibold text-gray-700 mb-1">Your Email</label>
              <input
                type="email"
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
                placeholder="Enter your email"
              />
            </div>

            <div className="mb-4">
              <label className="block font-semibold text-gray-700 mb-1">Message</label>
              <textarea
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
                rows="5"
                placeholder="Write your message..."
              ></textarea>
            </div>

            <button
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl shadow-md transition"
            >
              <Send size={18} />
              Send Message
            </button>

          </form>
        </div>
      </div>

    </div>
  );
};

export default Contact;
