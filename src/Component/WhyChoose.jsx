import React from "react";
import { FaChalkboardTeacher, FaDollarSign, FaClock, FaGlobe } from "react-icons/fa";

const benefits = [
  { icon: <FaChalkboardTeacher size={40} className="text-blue-600" />, title: "Learn from Experts", desc: "Get skills from experienced and talented instructors worldwide." },
  { icon: <FaDollarSign size={40} className="text-green-500" />, title: "Affordable Prices", desc: "Choose sessions that fit your budget without compromising quality." },
  { icon: <FaClock size={40} className="text-purple-500" />, title: "Flexible Schedule", desc: "Book sessions at your convenience and learn at your own pace." },
  { icon: <FaGlobe size={40} className="text-yellow-500" />, title: "Global Community", desc: "Connect with learners and instructors from around the world." },
];

const WhyChoose = () => {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-blue-600 mb-10">Why Choose SkillSwap?</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-300"
            >
              <div className="mb-4 flex justify-center items-center">{b.icon}</div>
              <h3 className="text-xl text-blue-800 font-semibold mb-2">{b.title}</h3>
              <p className="text-gray-600">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
