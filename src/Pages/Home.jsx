import React from "react";
import HeroSlider from "../Component/HeroSlider";
import { useLoaderData } from "react-router";
import PopularSkillCard from "../Component/PopularSkillCard";
import TopRatedProviders from "../Component/TopRatedProviders";
import HowItWorks from "../Component/HowItWorks";
import WhyChoose from "../Component/WhyChoose";

const Home = () => {
  const data = useLoaderData();

  // Show only first 6 items
  const popularSkills = data.slice(0, 8);

  return (
    <div className="space-y-20"> {/* Global vertical spacing between sections */}
      
      {/* Hero Section */}
      <section>
        <HeroSlider />
      </section>

      {/* Discover Section */}
      <section className="max-w-6xl mx-auto text-center px-4">
        <h2 className="text-3xl font-bold text-blue-600 mb-4">Discover New Skills</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Browse hundreds of skills from passionate creators. Learn, teach, and grow together!
        </p>
      </section>

      {/* Popular Skills Section */}
      <section className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-10">
          Popular Skills
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
          {popularSkills.map((res) => (
            <PopularSkillCard key={res.skillId} res={res} />
          ))}
        </div>
      </section>

      {/* Top Rated Providers */}
      <section className="max-w-7xl mx-auto px-4">
        <TopRatedProviders data={data} />
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-600">Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            "Design",
            "Tech",
            "Cooking",
            "Music",
            "Fitness",
            "Photography",
            "Marketing",
            "Languages",
          ].map((c) => (
            <div
              key={c}
              className="p-6 bg-white shadow-md rounded-lg text-center font-semibold hover:shadow-lg transition"
            >
              {c}
            </div>
          ))}
        </div>
      </section>

      {/* Blog Section */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-8">
          Latest Blogs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((b) => (
            <div
              key={b}
              className="bg-white shadow-md rounded-xl p-5 hover:shadow-xl transition"
            >
              <h3 className="font-bold text-lg mb-2">Blog Title {b}</h3>
              <p className="text-gray-600 text-sm">
                Short description about this blog post goes here...
              </p>
              <button className="mt-3 text-blue-600 font-semibold">Read More</button>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-blue-600 py-16 text-center text-white px-4">
        <h2 className="text-3xl font-bold mb-3">Join Our Newsletter</h2>
        <p className="opacity-90">Stay updated with new skills and offers!</p>
        <div className="mt-6 flex justify-center flex-col sm:flex-row gap-4 items-center">
          <input
            className="px-4 py-3 rounded-lg text-black w-64 focus:outline-none"
            placeholder="Enter email"
          />
          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200">
            Subscribe
          </button>
        </div>
      </section>

      {/* How it works + Why choose */}
      <section className="max-w-7xl mx-auto px-4 space-y-16">
        <HowItWorks />
        <WhyChoose />
      </section>
    </div>
  );
};

export default Home;
