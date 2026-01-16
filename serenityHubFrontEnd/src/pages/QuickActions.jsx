import React from "react";
import { Link } from "react-router-dom";

const QuickActions = () => {
  return (
    <div className="space-y-3">
      <Link
        to="/moodTracker"
        className="block bg-[#d8e2dc] text-[#54402d] text-center py-2 rounded-md hover:bg-[#bcd4cb]"
      >
        Log Today’s Mood
      </Link>

      <Link
        to="/community"
        className="block bg-[#faedcd] text-[#54402d] text-center py-2 rounded-md hover:bg-[#f1e0b0]"
      >
        Visit Community
      </Link>

      <Link
        to="/appointments"
        className="block bg-[#f6cfcf] text-[#54402d] text-center py-2 rounded-md hover:bg-[#eac3c3]"
      >
        Book Therapy Session
      </Link>
            <Link
        to="/resources"
        className="block bg-[#faedcd] text-[#54402d] text-center py-2 rounded-md hover:bg-[#f1e0b0]"
      >
        Resources and Articles
      </Link>
            <Link
        to="/chatBot"
        className="block bg-[#d8e2dc] text-[#54402d] text-center py-2 rounded-md hover:bg-[#bcd4cb]"
      >
        AI chat bot
      </Link>

    </div>
  );
};

export default QuickActions;
