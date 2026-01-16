import React from "react";

const categories = [
  "All",
  "Stress",
  "Anxiety",
  "Depression",
  "Meditation",
  "Lifestyle",
];

const CategoryFilter = ({ selected, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`px-4 py-1 rounded-full text-sm transition-all
            ${
              selected === category
                ? "bg-[#4f6f52] text-white"
                : "bg-[#e9ecef] text-[#54402d] hover:bg-[#faedcd]"
            }
          `}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
