const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-5 py-12">
      <h1 className="text-3xl font-bold text-blue-600 text-center mb-6">
        About SkillSwap
      </h1>

      <p className="text-lg text-gray-700 text-center leading-relaxed max-w-2xl mx-auto">
        SkillSwap is a platform where users can exchange skills and learn from
        each other. Our goal is to build a helpful learning community where
        knowledge becomes accessible for everyone.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-12">
        <div className="bg-white shadow-md p-6 rounded-lg">
          <h3 className="text-xl font-semibold text-blue-600 mb-2">Our Mission</h3>
          <p className="text-gray-700">
            To create an environment where everyone can grow by sharing and
            exchanging skills.
          </p>
        </div>

        <div className="bg-white shadow-md p-6 rounded-lg">
          <h3 className="text-xl font-semibold text-blue-600 mb-2">Our Vision</h3>
          <p className="text-gray-700">
            A global community where knowledge becomes the ultimate currency.
          </p>
        </div>

        <div className="bg-white shadow-md p-6 rounded-lg">
          <h3 className="text-xl font-semibold text-blue-600 mb-2">Our Values</h3>
          <p className="text-gray-700">
            Collaboration, learning, growth, and accessibility for all.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
