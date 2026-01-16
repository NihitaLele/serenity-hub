import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import LoginImage from "../assets/LoginImage.png";

const Login = () => {
  

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-10 bg-green-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 space-y-6"
      >
        <img
          src={LoginImage}
          alt="Login Illustration"
          className="w-24 h-24 mx-auto rounded-full object-cover shadow-sm"
        />

        <h3 className="text-2xl font-bold text-center text-green-800">
          Welcome Back to SerenityHub 🌿
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-green-700 mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-green-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            {emailError && (
              <p className="text-sm text-red-500 mt-1">{emailError}</p>
            )}
          </div>

          <div>
            <label className="block text-green-700 mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-green-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            {passwordError && (
              <p className="text-sm text-red-500 mt-1">{passwordError}</p>
            )}
          </div>

          <button className="w-full bg-green-600 text-white font-semibold py-2 rounded-md hover:bg-green-700 transition">
            Login
          </button>
        </div>

        <div className="text-center">
          <button className="text-sm text-green-700 hover:underline">
            Forgot Password?
          </button>
        </div>

        <div className="text-center">
          <p className="text-green-700 m-2">Haven’t signed up yet?</p>
          <Link
            to ="/register"
            className="mt-2 text-white bg-green-500 px-4 py-1 rounded-md hover:bg-green-600 transition"
          >
            Sign Up
       </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
