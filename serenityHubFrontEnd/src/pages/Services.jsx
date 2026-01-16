import React from "react";
import { motion } from "framer-motion";
import {
  UserCheck,
  LayoutDashboard,
  Smile,
  MessageCircle,
  BookOpen,
  Calendar,
  Bot,
} from "lucide-react";

const services = [
  {
    title: "Personalized Dashboard",
    description:
      "A customized dashboard displaying mood trends, recent activities, saved resources, and booked therapy sessions.",
    icon: <LayoutDashboard className="h-8 w-8 text-[#4f6f52]" />,
  },
  {
    title: "Mood Tracker & Self-Assessment",
    description:
      "Daily mood logging through emojis or scales with visual analytics to track emotional progress over time.",
    icon: <Smile className="h-8 w-8 text-[#4f6f52]" />,
  },
  {
    title: "Community Forum",
    description:
      "A safe, anonymous space for users to share thoughts, ask questions, and receive peer support under moderation.",
    icon: <MessageCircle className="h-8 w-8 text-[#4f6f52]" />,
  },
  {
    title: "Resources & Articles",
    description:
      "Curated articles, meditation guides, and coping techniques for stress, anxiety, and depression.",
    icon: <BookOpen className="h-8 w-8 text-[#4f6f52]" />,
  },
  {
    title: "Therapist Appointments",
    description:
      "Browse verified therapist profiles, check availability, and book online consultation sessions with reminders.",
    icon: <Calendar className="h-8 w-8 text-[#4f6f52]" />,
  },
  {
    title: "AI Chatbot Support",
    description:
      "An AI-powered chatbot offering instant responses to FAQs, motivational quotes, and relaxation tips.",
    icon: <Bot className="h-8 w-8 text-[#4f6f52]" />,
  },
];

const Services = () => {
  return (
    <section className="py-16 bg-[#f8f9fa]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-[#54402d] mb-4">
           Services
          </h2>
          <div className="w-24 h-1 bg-[#faedcd] mx-auto mb-6"></div>
          <p className="text-[#6c757d] max-w-3xl mx-auto">
            The SerenityHub platform is designed with modular architecture to
            provide secure, scalable, and user-friendly mental health services.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-lg font-semibold text-[#54402d] mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-[#6c757d]">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Footer Text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <p className="text-[#6c757d] max-w-2xl mx-auto">
            SerenityHub integrates technology with mental healthcare to ensure
            accessibility, security, and emotional wellbeing for all users.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Services;
