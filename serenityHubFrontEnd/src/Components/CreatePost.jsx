import React, { useState } from "react";

const CreatePost = ({ onAddPost }) => {
  const [content, setContent] = useState("");

  const submitPost = () => {
    if (!content.trim()) return;

    const newPost = {
      author: "Anonymous",
      content,
      date: new Date().toLocaleString(),
      replies: [],
    };

    onAddPost(newPost);
    setContent("");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold text-[#54402d] mb-3">
        Share Something
      </h3>

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write anonymously..."
        className="w-full border border-[#d8e2dc] rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#bcd4cb]"
        rows={4}
      />

      <button
        onClick={submitPost}
        className="mt-4 bg-[#4f6f52] text-white px-6 py-2 rounded-md hover:bg-[#3f5c45] transition-all"
      >
        Post
      </button>
    </div>
  );
};

export default CreatePost;
