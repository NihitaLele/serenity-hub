import React, { useState } from "react";
import { motion } from "framer-motion";
import CreatePost from "../Components/CreatePost.jsx";
import ForumPost from "../Components/ForumPost.jsx";

const CommunityForum = () => {
  const [posts, setPosts] = useState([]);

  const addPost = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const addReply = (postIndex, reply) => {
    const updatedPosts = [...posts];
    updatedPosts[postIndex].replies.push(reply);
    setPosts(updatedPosts);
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
            Community Forum 💬
          </h2>
          <p className="text-[#6c757d] mt-2">
            Share your thoughts anonymously and support each other.
          </p>
        </motion.div>

        {/* Create Post */}
        <CreatePost onAddPost={addPost} />

        {/* Posts */}
        {posts.length === 0 ? (
          <div className="bg-white p-6 rounded-xl shadow-sm text-center text-[#6c757d]">
            No posts yet. Be the first to share 🌱
          </div>
        ) : (
          posts.map((post, index) => (
            <ForumPost
              key={index}
              post={post}
              index={index}
              onReply={addReply}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default CommunityForum;
