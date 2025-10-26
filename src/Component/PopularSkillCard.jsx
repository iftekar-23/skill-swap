import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";


const PopularSkillCard = ({ res }) => {
  const { image, skillName, rating, price, providerName, category } = res || {};

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className="w-full h-[420px] flex flex-col bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
    >
     
      <div className="relative h-48 flex-shrink-0 overflow-hidden">
        <img
          src={image}
          alt={skillName}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {category && (
          <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
            {category}
          </span>
        )}
      </div>

  
      <div className="p-5 flex flex-col justify-between flex-grow">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-1 line-clamp-2">
            {skillName || "Untitled Skill"}
          </h3>

          <p className="text-sm text-gray-500 mb-3">
            by <span className="font-medium text-gray-700">{providerName || "Unknown"}</span>
          </p>

          <div className="flex items-center gap-2 mb-3 text-sm">
            <span className="text-yellow-400">⭐</span>
            <span className="text-gray-700">{rating ?? "N/A"} / 5</span>
          </div>

          <p className="text-blue-600 font-semibold text-sm">
            💰 Price: ${price ?? "—"}
          </p>
        </div>

        <Link
          to={`/skills/${res?.skillId ?? ""}`}
          className="block text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-all duration-300 mt-4"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
};

export default PopularSkillCard;
