import React, { useState } from "react";

const ForumPost = ({ post, index, onReply }) => {
  const [replyText, setReplyText] = useState("");

  const submitReply = () => {
    if (!replyText.trim()) return;

    onReply(index, {
      author: "Anonymous",
      text: replyText,
      date: new Date().toLocaleString(),
    });

    setReplyText("");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm space-y-4">
      {/* Post */}
      <div>
        <div className="flex justify-between text-sm text-[#6c757d] mb-1">
          <span>{post.author}</span>
          <span>{post.date}</span>
        </div>
        <p className="text-[#54402d]">{post.content}</p>
      </div>

      {/* Replies */}
      {post.replies.length > 0 && (
        <div className="pl-4 border-l border-[#d8e2dc] space-y-3">
          {post.replies.map((reply, i) => (
            <div key={i}>
              <div className="flex justify-between text-xs text-[#6c757d]">
                <span>{reply.author}</span>
                <span>{reply.date}</span>
              </div>
              <p className="text-sm text-[#54402d]">{reply.text}</p>
            </div>
          ))}
        </div>
      )}

      {/* Reply Box */}
      <div>
        <textarea
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          placeholder="Reply anonymously..."
          className="w-full border border-[#d8e2dc] rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#bcd4cb]"
          rows={2}
        />

        <button
          onClick={submitReply}
          className="mt-2 text-sm bg-[#d8e2dc] text-[#54402d] px-4 py-1 rounded-md hover:bg-[#bcd4cb] transition-all"
        >
          Reply
        </button>
      </div>
    </div>
  );
};

export default ForumPost;
