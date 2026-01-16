import React, { useState } from "react";
import { motion } from "framer-motion";
import ChatMessage from "../Components/ChatMessage.jsx";

const botResponses = {
  stress:
    "Try taking 5 deep breaths. Inhale for 4 seconds and exhale for 6 seconds 🌿",
  anxiety:
    "You’re not alone. Ground yourself by naming 5 things you can see, 4 you can touch, and 3 you can hear.",
  sad: "It’s okay to feel this way. Small steps matter. You are doing your best 💛",
  meditation:
    "Try a 5-minute meditation: Sit comfortably, close your eyes, and focus on your breath 🧘‍♀️",
  help: "I’m here to listen. You can talk to me or consider booking a session with a therapist.",
  default:
    "I’m here for you 💬 Try asking about stress, anxiety, meditation, or motivation.",
};

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! I’m your Serenity Assistant 🤍 How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    const lowerInput = input.toLowerCase();

    let reply = botResponses.default;

    if (lowerInput.includes("stress")) reply = botResponses.stress;
    else if (lowerInput.includes("anxiety")) reply = botResponses.anxiety;
    else if (lowerInput.includes("sad")) reply = botResponses.sad;
    else if (lowerInput.includes("meditation")) reply = botResponses.meditation;
    else if (lowerInput.includes("help")) reply = botResponses.help;

    const botMessage = { sender: "bot", text: reply };

    setMessages([...messages, userMessage, botMessage]);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md h-[80vh] bg-white rounded-xl shadow-lg flex flex-col"
      >
        {/* Header */}
        <div className="p-4 bg-[#4f6f52] text-white rounded-t-xl text-center font-semibold">
          Serenity AI Assistant 🤖
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 space-y-3 overflow-y-auto scrollbar-thin scrollbar-thumb-[#bcd4cb] scrollbar-track-transparent">
          {messages.map((msg, index) => (
            <ChatMessage key={index} message={msg} />
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t flex gap-2">
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#bcd4cb]"
          />
          <button
            onClick={handleSend}
            className="bg-[#4f6f52] text-white px-4 py-2 rounded-md hover:bg-[#3f5f45]"
          >
            Send
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Chatbot;
