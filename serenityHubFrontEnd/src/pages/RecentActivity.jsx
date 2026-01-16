import React from "react";

const activities = [
  "Logged mood as 😊 Happy",
  "Read article: Managing Anxiety",
  "Booked session with Dr. Sharma",
  "Posted in Community Forum",
];

const RecentActivity = () => {
  return (
    <ul className="space-y-3 text-[#6c757d]">
      {activities.map((item, index) => (
        <li
          key={index}
          className="border-l-4 border-[#d8e2dc] pl-4"
        >
          {item}
        </li>
      ))}
    </ul>
  );
};

export default RecentActivity;
