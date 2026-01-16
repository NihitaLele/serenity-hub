import { Link } from "react-router-dom";

const Footer = () => {
  

  return (
    <footer className="bg-green-50 mt-auto border-t border-green-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-green-200 flex items-center justify-center text-green-800 font-bold">
                🌿
              </div>
              <span className="text-2xl font-bold text-green-800">
                SerenityHub
              </span>
            </div>

            <p className="text-green-700 mb-4 text-sm">
              A calm and supportive platform designed to promote
              mental wellness, emotional balance, and mindful living.
            </p>

            {/* Social Icons
            <div className="flex gap-4 text-green-700">
              {["twitter", "instagram", "linkedin"].map((_, i) => (
                <button
                  key={i}
                  className="hover:text-green-900 transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                </button>
              ))}
            </div> */}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-green-800 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-green-700 hover:text-green-900">
                  Home
               </Link>
              </li>
              <li>
                <Link to="aboutUs" className="text-green-700 hover:text-green-900">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="services" className="text-green-700 hover:text-green-900">
                  Services
               </Link>
              </li>
              <li>
                <button className="text-green-700 hover:text-green-900">
                  Articles
                </button>
              </li>
              <li>
                <button className="text-green-700 hover:text-green-900">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-green-800 mb-4">
              Our Services
            </h3>
            <ul className="space-y-2 text-sm text-green-700">
              <li>Personalized Dashboard</li>
              <li>Mood Tracker & Self-Assessment</li>
              <li>Community Forum</li>
              <li>Resources & Articles</li>
              <li>Therapist Appointments</li>
              <li>AI Chatbot Support</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-green-800 mb-4">
              Stay Connected
            </h3>
            <p className="text-green-700 text-sm mb-4">
              Subscribe for wellness tips and platform updates.
            </p>

            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-2 bg-white border border-green-200 rounded-l-md focus:outline-none focus:ring-1 focus:ring-green-400 grow text-sm"
              />
              <button className="bg-green-600 text-white px-4 py-2 rounded-r-md hover:bg-green-700 transition text-sm">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-100 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-green-700">
          <p>
            © {new Date().getFullYear()} SerenityHub. All rights reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <button className="hover:text-green-900">Privacy Policy</button>
            <button className="hover:text-green-900">Terms of Service</button>
            <button className="hover:text-green-900">Cookies</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
