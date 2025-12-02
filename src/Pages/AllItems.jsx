import React, { useEffect, useState } from "react";

const AllItems = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("/skills.json")
      .then((res) => res.json())
      .then((data) => setItems(data));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      <h1 className="text-3xl font-bold text-blue-600 text-center mb-8">
        All Skill Items
      </h1>

      {items.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-lg p-5 hover:shadow-xl hover:-translate-y-1 transition"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover rounded-lg"
              />

              <h2 className="text-xl font-bold mt-4 text-gray-800">
                {item.title}
              </h2>

              <p className="text-gray-600 my-2">
                {item.description.slice(0, 60)}...
              </p>

              <p className="font-semibold text-blue-600 mt-2">
                Category: {item.category}
              </p>

              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition w-full">
                View Details
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllItems;
