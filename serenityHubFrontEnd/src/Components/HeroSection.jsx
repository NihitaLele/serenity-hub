import { Link } from "react-router-dom";


const HeroSection = () => {
  return (
    <section className="bg-green-50 py-24 px-6 text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-6">
        Your Safe Space for Mental Wellness 🌱
      </h1>

      <p className="max-w-2xl mx-auto text-green-700 text-lg mb-10">
        SerenityHub is a mental wellness platform designed to help users
        track moods, reflect on emotions, and improve mental well-being
        through structured tools and community support.
      </p>

      <div className="flex justify-center gap-4">
        <Link to="/register" className="px-6 py-3 bg-green-600 text-white rounded-full hover:bg-green-700 transition">
          Get Started
        </Link>

        <Link to="/aboutUs" className="px-6 py-3 border border-green-600 text-green-700 rounded-full hover:bg-green-100 transition">
          Learn More
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
