import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SkillDetails = () => {
  const { skillId } = useParams();
  const [skill, setSkill] = useState(null);

  useEffect(() => {
    fetch("/skills.json")
      .then((res) => res.json())
      .then((data) => {
        // Use skillId instead of id
        const found = data.find((item) => item.skillId === parseInt(skillId));
        setSkill(found);
      });
  }, [skillId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Session booked successfully!");
    e.target.reset();
  };

  if (!skill) return <p className="text-center mt-20">Loading...</p>;

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-10">
      <ToastContainer />

      <Link to="/all-items" className="text-blue-600 hover:underline mb-6 inline-block">
        ← Back to All Items
      </Link>

      <div className="flex flex-col md:flex-row gap-8 bg-white shadow-lg rounded-2xl overflow-hidden">
        <div className="md:w-1/2 flex justify-center items-center bg-gray-100">
          <img
            src={skill.image}
            alt={skill.skillName}
            className="w-full h-auto max-h-[500px] object-contain rounded-l-2xl"
          />
        </div>

        <div className="md:w-1/2 p-6 flex flex-col justify-between space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {skill.skillName}
            </h1>
            <p className="text-gray-500 mb-1">by {skill.providerName}</p>

            <p className="text-yellow-500 font-semibold mb-1">
              ⭐ {skill.rating} / 5
            </p>

            <p className="text-blue-600 font-semibold mb-4">
              💰 ${skill.price}
            </p>

            <p className="text-gray-600 mb-4">{skill.description}</p>

            <p className="text-gray-500 mb-4">
              Slots Available: <span className="font-medium">{skill.slotsAvailable}</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full border border-gray-300 text-blue-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full border border-gray-300 text-blue-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />

            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-all duration-300">
              Book Session
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SkillDetails;
