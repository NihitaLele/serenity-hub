import React from "react";

const ArticleCard = ({ article }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm space-y-3">
      <span className="text-xs bg-[#d8e2dc] text-[#54402d] px-3 py-1 rounded-full">
        {article.category}
      </span>

      <h3 className="text-lg font-semibold text-[#54402d]">
        {article.title}
      </h3>

      <p className="text-sm text-[#6c757d]">
        {article.description}
      </p>

      <button className="text-sm font-medium text-[#4f6f52] hover:underline">
        Read More →
      </button>
    </div>
  );
};

export default ArticleCard;
