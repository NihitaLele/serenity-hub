import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SignUpImage from "../assets/SignUpImage.png";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    const passwordRegex =
      /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{6,}$/;
    return passwordRegex.test(password);
  };

  const userRegister = () => {
    let valid = true;
    setEmailError("");
    setPasswordError("");

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address.");
      valid = false;
    }

    if (!validatePassword(password)) {
      setPasswordError(
        "Password must be at least 6 characters, include a number and a special character."
      );
      valid = false;
    }

    if (!valid) return;

    // Backend API call will come later
    console.log("User Registered:", { name, email, password });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 px-4 py-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 space-y-6"
      >
        <img
          src={SignUpImage}
          alt="Signup Illustration"
          className="w-24 h-24 mx-auto rounded-full object-cover shadow-sm"
        />

        <h3 className="text-2xl font-bold text-center text-green-800">
          Join SerenityHub 🌿
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-green-700 mb-1">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border border-green-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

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
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-green-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            {passwordError && (
              <p className="text-sm text-red-500 mt-1">{passwordError}</p>
            )}
          </div>

          <button
            onClick={userRegister}
            className="w-full bg-green-600 text-white font-semibold py-2 rounded-md hover:bg-green-700 transition"
          >
            Sign Up
          </button>
        </div>

        <p className="text-sm text-center text-green-700">
          By using this platform, you agree to SerenityHub’s{" "}
          <u>Privacy Policy</u> & <u>Terms of Use</u>.
        </p>

        <div className="text-center">
          <p className="text-green-700">Already have an account?</p>
          <Link
            to="/login"
            className="inline-block mt-2 text-white bg-green-500 px-4 py-1 rounded-md hover:bg-green-600 transition"
          >
            Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
