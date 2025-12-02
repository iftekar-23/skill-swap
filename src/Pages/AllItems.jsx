import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const AllItems = () => {
  const [items, setItems] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [sortOrder, setSortOrder] = useState(""); 
  const [category, setCategory] = useState("");

  useEffect(() => {
    fetch("/skills.json")
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
        setFiltered(data);
      });
  }, []);

  // Handle Filter
  const handleFilter = (value) => {
    setCategory(value);
    if (value === "") {
      setFiltered(items);
    } else {
      const result = items.filter((item) => item.category === value);
      setFiltered(result);
    }
  };

  // Handle Sorting
  const handleSort = (order) => {
    setSortOrder(order);

    let sortedData = [...filtered];

    if (order === "asc") {
      sortedData.sort((a, b) => a.price - b.price);
    } else if (order === "desc") {
      sortedData.sort((a, b) => b.price - a.price);
    }

    setFiltered(sortedData);
  };

  return (
    <div className="max-w-7xl mx-auto px-5 py-12">
      <h1 className="text-4xl font-extrabold text-center text-blue-600 mb-10">
        Explore All Skill Items
      </h1>

      {/* Filter + Sort */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
        
        {/* Category Filter */}
        <select
          value={category}
          onChange={(e) => handleFilter(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:ring-2 focus:ring-blue-600 w-full md:w-1/3"
        >
          <option value="">Filter by Category</option>
          <option value="Web Development">Web Development</option>
          <option value="Graphics Design">Graphics Design</option>
          <option value="Marketing">Marketing</option>
          <option value="Programming">Programming</option>
        </select>

        {/* Sorting */}
        <select
          value={sortOrder}
          onChange={(e) => handleSort(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:ring-2 focus:ring-blue-600 w-full md:w-1/3"
        >
          <option value="">Sort by Price</option>
          <option value="asc">Low → High</option>
          <option value="desc">High → Low</option>
        </select>
      </div>

      {/* Items Grid */}
      {filtered.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">No items found...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item) => (
            <div
              key={item.skillId}
              className="bg-white rounded-2xl shadow-lg p-5 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover rounded-xl"
              />

              <h2 className="text-2xl font-bold mt-4 text-gray-800">
                {item.title}
              </h2>

              <p className="text-gray-600 mt-2 mb-3">
                {item.description.slice(0, 70)}...
              </p>

              <div className="flex justify-between items-center mb-3">
                <p className="font-semibold text-blue-600">
                  Category: {item.category}
                </p>
                <p className="font-bold text-green-600">${item.price}</p>
              </div>

              <Link to={`/skills/${item.skillId}`}>
                <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl font-semibold hover:bg-blue-700 transition">
                  View Details
                </button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllItems;
