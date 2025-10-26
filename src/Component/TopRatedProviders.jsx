import React from "react";
import { motion } from "framer-motion";

const TopRatedProviders = ({ data }) => {
  // get top 3 by rating
  const topProviders = [...data].sort((a, b) => b.rating - a.rating).slice(0, 3);

  return (
    <section className="max-w-6xl mx-auto px-4 py-10 text-center">
      <h2 className="text-3xl font-bold text-blue-600 mb-8">
        🌟 Top Rated Providers
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {topProviders.map((item) => (
          <motion.div
            key={item.skillId}
            className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={item.image}
              alt={item.skillName}
              className="w-full h-48 object-cover"
            />
            <div className="p-5 text-left">
              <h3 className="text-lg font-semibold text-gray-800">
                {item.providerName}
              </h3>
              <p className="text-sm text-gray-500 mb-2">{item.skillName}</p>
              <p className="text-yellow-500 font-semibold mb-2">
                ⭐ {item.rating}
              </p>
              <p className="text-blue-600 font-semibold">
                ${item.price} / session
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TopRatedProviders;
