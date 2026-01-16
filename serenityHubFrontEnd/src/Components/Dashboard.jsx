import React from "react";
import { motion } from "framer-motion";
import MoodChart from "../pages/MoodChart.jsx";
import QuickActions from "../pages/QuickActions.jsx";
import RecentActivity from "../pages/RecentActivity.jsx";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-[#f8f9fa] px-6 py-10">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-xl p-6 shadow-sm flex justify-between items-center"
        >
          <div>
            <h2 className="text-2xl font-bold text-[#54402d]">
              Welcome back, Nihita 🌿
            </h2>
            <p className="text-[#6c757d]">
              Let’s take a look at how you’re feeling today.
            </p>
          </div>
          <div className="text-4xl">😊</div>
        </motion.div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-sm text-[#6c757d]">Today’s Mood</p>
            <h3 className="text-3xl font-bold text-[#4f6f52] mt-2">
              Happy 😄
            </h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-sm text-[#6c757d]">Mood Streak</p>
            <h3 className="text-3xl font-bold text-[#4f6f52] mt-2">
              6 Days 🔥
            </h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-sm text-[#6c757d]">Upcoming Session</p>
            <h3 className="text-lg font-semibold text-[#54402d] mt-2">
              Dr. A. Sharma
            </h3>
            <p className="text-sm text-[#6c757d]">Tomorrow • 6:00 PM</p>
          </div>
        </div>

        {/* Mood Chart + Quick Actions */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold text-[#54402d] mb-4">
              Weekly Mood Overview
            </h3>
            <MoodChart />
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold text-[#54402d] mb-4">
              Quick Actions
            </h3>
            <QuickActions />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-semibold text-[#54402d] mb-4">
            Recent Activity
          </h3>
          <RecentActivity />
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
