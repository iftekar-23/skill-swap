import React, { useEffect } from "react";
import { FaFacebook, FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import logo from '../assets/Skill-swap-logo.png'


const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <footer className="bg-gray-900 text-gray-300 pt-14 pb-6 mt-20" data-aos="fade-up">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-gray-700 pb-12">

          {/* Logo & Short Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Logo" className="w-12 h-12" />
              <h2 className="text-xl font-bold text-white">SkillSwap</h2>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Learn, Teach & Grow together.  
              Find skills or share your expertise in a global learning community.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">Quick Links</h2>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-blue-400 transition">Home</a></li>
              <li><a href="/all-skills" className="hover:text-blue-400 transition">All Skills</a></li>
              <li><a href="/providers" className="hover:text-blue-400 transition">Top Providers</a></li>
              <li><a href="/blogs" className="hover:text-blue-400 transition">Blogs</a></li>
            </ul>
          </div>

          {/* Useful Pages */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">Useful Pages</h2>
            <ul className="space-y-2">
              <li><a href="/privacy" className="hover:text-blue-400 transition">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-blue-400 transition">Terms & Conditions</a></li>
              <li><a href="/support" className="hover:text-blue-400 transition">Help & Support</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">Follow Us</h2>
            <div className="flex space-x-5">
              <a href="https://facebook.com" target="_blank" className="hover:text-blue-500 transition hover:scale-110">
                <FaFacebook size={26} />
              </a>
              <a href="https://linkedin.com" target="_blank" className="hover:text-blue-400 transition hover:scale-110">
                <FaLinkedin size={26} />
              </a>
              <a href="https://instagram.com" target="_blank" className="hover:text-pink-500 transition hover:scale-110">
                <FaInstagram size={26} />
              </a>
              <a href="https://github.com" target="_blank" className="hover:text-gray-300 transition hover:scale-110">
                <FaGithub size={26} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-gray-500 text-sm mt-6">
          <p>
            © {new Date().getFullYear()} <span className="text-gray-300 font-semibold">SkillSwap</span>. All rights reserved.
          </p>
          <p className="mt-2 sm:mt-0">Developed with ❤️ using React + Tailwind CSS</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
