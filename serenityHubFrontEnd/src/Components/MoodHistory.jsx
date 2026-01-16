import React from "react";

const MoodHistory = ({ history }) => {
  if (history.length === 0) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm text-center text-[#6c757d]">
        No mood entries yet 🌱
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold text-[#54402d] mb-4">
        Recent Mood Entries
      </h3>

      <ul className="space-y-4">
        {history.map((item, index) => (
          <li
            key={index}
            className="border-l-4 border-[#d8e2dc] pl-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xl">{item.emoji}</span>
              <span className="text-sm text-[#6c757d]">
                {item.date}
              </span>
            </div>

            <p className="text-[#54402d] font-medium">
              {item.label}
            </p>

            {item.note && (
              <p className="text-[#6c757d] text-sm mt-1">
                “{item.note}”
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MoodHistory;
