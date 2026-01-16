import React from "react";

const ChatMessage = ({ message }) => {
  const isBot = message.sender === "bot";

  return (
    <div
      className={`flex ${isBot ? "justify-start" : "justify-end"}`}
    >
      <div
        className={`max-w-xs px-4 py-2 rounded-xl text-sm
          ${
            isBot
              ? "bg-[#e9f5ec] text-[#54402d]"
              : "bg-[#4f6f52] text-white"
          }
        `}
      >
        {message.text}
      </div>
    </div>
  );
};

export default ChatMessage;
