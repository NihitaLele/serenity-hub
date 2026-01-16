import React from "react";
import { motion } from "framer-motion";

const AboutUs = () => {
  return (
    <section className="py-16 bg-green-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-green-800 mb-4">
              About SerenityHub 🌿
            </h2>
            <div className="w-24 h-1 bg-green-300 mx-auto mb-6"></div>
            <p className="text-green-700 max-w-2xl mx-auto">
              Guiding individuals toward emotional balance, mental clarity,
              and mindful living.
            </p>
          </div>

          {/* Story */}
          <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
            <div className="lg:w-1/2">
              <img
                src="https://media.licdn.com/dms/image/D4D12AQEDl8RzVI5fng/article-cover_image-shrink_720_1280/0/1685531451448?e=2147483647&v=beta&t=a8OMlDKrZfOaZv1Bdjh5mCAOawDKe9KsF-O98Cbr2JQ"
                alt="Our Journey"
                className="rounded-lg shadow-md object-cover w-full h-96"
              />
            </div>

            <div className="lg:w-1/2">
              <h3 className="text-2xl font-semibold text-green-800 mb-4">
                Our Story
              </h3>
              <p className="text-green-700 mb-4">
                SerenityHub was created with a simple belief, mental wellness
                should be accessible, supportive, and easy to integrate into
                daily life. What started as an academic idea evolved into a
                holistic digital platform.
              </p>
              <p className="text-green-700 mb-4">
                Instead of scattered solutions, SerenityHub brings mood tracking,
                reflection, journaling, and wellness insights together in one
                unified system designed for clarity and growth.
              </p>
              <p className="text-green-700">
                Today, SerenityHub supports users in nurturing their{" "}
                <strong>🧠 Mind</strong>, <strong>💚 Emotions</strong>, and{" "}
                <strong>🌱 Lifestyle</strong>, one calm step at a time.
              </p>
            </div>
          </div>

          {/* Mission & Values */}
          <div className="bg-white rounded-xl p-8 shadow-sm mb-20">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-semibold text-green-800 mb-4">
                  Our Mission
                </h3>
                <p className="text-green-700 mb-6">
                  Our mission is to empower individuals through digital tools
                  that promote emotional awareness, mental resilience, and
                  mindful habits using evidence-based approaches.
                </p>
                <div className="bg-green-100 p-6 rounded-lg">
                  <p className="italic text-green-800">
                    “True wellness begins when we listen to our mind and care
                    for it with intention.”
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-green-800 mb-4">
                  Our Values
                </h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: "Holistic Wellbeing",
                      desc: "Supporting emotional, mental, and lifestyle balance.",
                    },
                    {
                      title: "Authenticity",
                      desc: "Encouraging genuine self-awareness and reflection.",
                    },
                    {
                      title: "Inclusivity",
                      desc: "Creating a safe and supportive environment for all.",
                    },
                    {
                      title: "Evidence-Based Design",
                      desc: "Combining psychology principles with modern technology.",
                    },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <div className="bg-green-200 rounded-full p-1 mr-3 mt-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 text-green-800"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div>
                        <strong className="text-green-800">{item.title}</strong>
                        <p className="text-green-700">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-green-800 text-center mb-12">
              What Our Community Says
            </h3>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Bunny B.",
                  text:
                    "SerenityHub helped me build consistent habits and understand my emotions better. It’s simple yet powerful.",
                  img:
                    "https://i.pinimg.com/236x/36/32/39/363239ad815ea1bc2c059cfcd124437d.jpg",
                },
                {
                  name: "Mewjin M.",
                  text:
                    "The mood tracking and reflection tools gave me clarity during stressful times. Highly recommended.",
                  img:
                    "https://i.pinimg.com/236x/3c/e1/4a/3ce14ac1ee8ca62c7e10231c9e003457.jpg",
                },
                {
                  name: "CapyBara R.",
                  text:
                    "I love how everything is in one place. SerenityHub feels calm, supportive, and thoughtful.",
                  img:
                    "https://i.pinimg.com/236x/39/d7/ff/39d7ffdb4f4055d3efad912a52f178e3.jpg",
                },
              ].map((user, i) => (
                <div key={i} className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="flex items-center mb-4">
                    <img
                      src={user.img}
                      alt={user.name}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h4 className="font-medium text-green-800">
                        {user.name}
                      </h4>
                      <p className="text-sm text-green-600">User</p>
                    </div>
                  </div>
                  <p className="text-green-700 italic">
                    “{user.text}”
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
