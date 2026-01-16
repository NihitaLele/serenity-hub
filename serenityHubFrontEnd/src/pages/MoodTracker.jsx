import React, { useState } from "react";
import { motion } from "framer-motion";
import MoodHistory from "../Components/MoodHistory.jsx";

const moods = [
  { emoji: "😄", label: "Happy", value: 5 },
  { emoji: "🙂", label: "Calm", value: 4 },
  { emoji: "😐", label: "Neutral", value: 3 },
  { emoji: "😔", label: "Sad", value: 2 },
  { emoji: "😣", label: "Stressed", value: 1 },
];

const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState("");
  const [history, setHistory] = useState([]);

  const saveMood = () => {
    if (!selectedMood) return;

    const newEntry = {
      date: new Date().toLocaleDateString(),
      ...selectedMood,
      note,
    };

    setHistory([newEntry, ...history]);
    setNote("");
    setSelectedMood(null);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] px-6 py-10">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white p-6 rounded-xl shadow-sm text-center"
        >
          <h2 className="text-3xl font-bold text-[#54402d]">
            Mood Tracker 🌿
          </h2>
          <p className="text-[#6c757d] mt-2">
            How are you feeling today?
          </p>
        </motion.div>

        {/* Mood Selection */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-semibold text-[#54402d] mb-4">
            Select Your Mood
          </h3>

          <div className="grid grid-cols-5 gap-4 text-center">
            {moods.map((mood) => (
              <button
                key={mood.label}
                onClick={() => setSelectedMood(mood)}
                className={`p-4 rounded-lg border text-2xl transition-all
                  ${
                    selectedMood?.label === mood.label
                      ? "bg-[#d8e2dc] border-[#4f6f52]"
                      : "border-[#e9ecef] hover:bg-[#faedcd]"
                  }
                `}
              >
                <div>{mood.emoji}</div>
                <p className="text-sm mt-1 text-[#54402d]">
                  {mood.label}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Note */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-semibold text-[#54402d] mb-2">
            Add a Note (optional)
          </h3>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write how your day went..."
            className="w-full border border-[#d8e2dc] rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#bcd4cb]"
            rows={4}
          />
        </div>

        {/* Save Button */}
        <button
          onClick={saveMood}
          className="w-full bg-[#4f6f52] text-white py-3 rounded-md font-semibold hover:bg-[#3f5c45] transition-all"
        >
          Save Mood
        </button>

        {/* Mood History */}
        <MoodHistory history={history} />
      </div>
    </div>
  );
};

export default MoodTracker;
