import React from "react";
import { FaUser, FaBook, FaHandshake } from "react-icons/fa"; 

const steps = [
  {
    icon: <FaUser size={40} className="text-blue-600" />,
    title: "Sign Up",
    description: "Create your free account in a few simple steps to start learning or teaching.",
  },
  {
    icon: <FaBook size={40} className="text-blue-600" />,
    title: "Browse Skills",
    description: "Explore hundreds of skills offered by talented individuals around the world.",
  },
  {
    icon: <FaHandshake size={40} className="text-blue-600" />,
    title: "Connect & Learn",
    description: "Book sessions, interact with providers, and start learning immediately.",
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-blue-600 mb-10">How It Works</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition-all duration-300"
            >
              <div className="mb-4 flex justify-center">{step.icon}</div>
              <h3 className="text-xl text-blue-800 font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
