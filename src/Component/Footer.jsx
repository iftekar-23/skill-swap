import React, { useEffect } from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <footer
      className="bg-gray-900 text-gray-200 py-10 mt-16"
      data-aos="fade-up"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-gray-700 pb-8">
          
        
          <div>
            <h2 className="text-lg font-semibold text-white mb-3">Contact Info</h2>
            <p className="text-gray-400">123 React Street, HP City</p>
            <p className="text-gray-400">Email: support@example.com</p>
            <p className="text-gray-400">Phone: 01311123-4567</p>
          </div>

          
          <div className="text-center">
            <h2 className="text-lg font-semibold text-white mb-3">Follow Us</h2>
            <div className="flex justify-center space-x-5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-500 transition-transform transform hover:scale-110"
              >
                <FaFacebook size={24} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-transform transform hover:scale-110"
              >
                <FaTwitter size={24} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-pink-500 transition-transform transform hover:scale-110"
              >
                <FaInstagram size={24} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-300 transition-transform transform hover:scale-110"
              >
                <FaGithub size={24} />
              </a>
            </div>
          </div>

          <div className="md:text-right text-center">
            <h2 className="text-lg font-semibold text-white mb-3">Quick Links</h2>
            <a
              href="#"
              className="text-gray-400 hover:text-blue-500 block mb-2 transition"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-blue-500 block mb-2 transition"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-blue-500 block transition"
            >
              Help & Support
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} MyWebsite. All rights reserved.</p>
          <p>Made with Hero using React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
