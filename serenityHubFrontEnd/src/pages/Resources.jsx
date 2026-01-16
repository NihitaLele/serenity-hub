import React, { useState } from "react";
import { motion } from "framer-motion";
import ArticleCard from "../Components/ArticleCard.jsx";
import CategoryFilter from "../Components/CategoryFilter.jsx";

const articlesData = [
  {
    id: 1,
    title: "Managing Daily Stress",
    category: "Stress",
    description:
      "Learn simple techniques to manage stress and improve mental clarity.",
  },
  {
    id: 2,
    title: "Understanding Anxiety",
    category: "Anxiety",
    description:
      "Explore what anxiety is and how to cope with anxious thoughts.",
  },
  {
    id: 3,
    title: "5-Minute Meditation Guide",
    category: "Meditation",
    description:
      "A quick meditation routine to calm your mind and body.",
  },
  {
    id: 4,
    title: "Overcoming Low Mood",
    category: "Depression",
    description:
      "Helpful coping strategies to support emotional wellbeing.",
  },
  {
    id: 5,
    title: "Building Healthy Habits",
    category: "Lifestyle",
    description:
      "Small habits that lead to long-term wellness improvements.",
  },
];

const Resources = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredArticles =
    selectedCategory === "All"
      ? articlesData
      : articlesData.filter(
          (article) => article.category === selectedCategory
        );

  return (
    <div className="min-h-screen bg-[#f8f9fa] px-6 py-10">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white p-6 rounded-xl shadow-sm text-center"
        >
          <h2 className="text-3xl font-bold text-[#54402d]">
            Wellness Resources 📖
          </h2>
          <p className="text-[#6c757d] mt-2">
            Explore articles, guides, and tools to support your mental health.
          </p>
        </motion.div>

        {/* Category Filter */}
        <CategoryFilter
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        {/* Articles */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

      </div>
    </div>
  );
};

export default Resources;
