import React, { useState } from "react";
import { motion } from "framer-motion";
import TherapistCard from "../Components/TherapistCard.jsx";

const therapistsData = [
  {
    id: 1,
    name: "Dr. Ananya Sharma",
    specialization: "Clinical Psychologist",
    experience: "8+ years",
    availability: ["10:00 AM", "2:00 PM", "6:00 PM"],
  },
  {
    id: 2,
    name: "Dr. Rohan Mehta",
    specialization: "Mental Wellness Coach",
    experience: "5+ years",
    availability: ["11:00 AM", "4:00 PM"],
  },
  {
    id: 3,
    name: "Dr. Neha Kapoor",
    specialization: "Therapist & Counselor",
    experience: "10+ years",
    availability: ["9:00 AM", "1:00 PM", "5:00 PM"],
  },
];

const TherapistAppointments = () => {
  const [bookedMessage, setBookedMessage] = useState("");

  const handleBooking = (therapist, slot) => {
    setBookedMessage(
      `✅ Appointment booked with ${therapist.name} at ${slot}`
    );
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] px-6 py-10">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white p-6 rounded-xl shadow-sm text-center"
        >
          <h2 className="text-3xl font-bold text-[#54402d]">
            Book a Therapist Session 🧑‍⚕️
          </h2>
          <p className="text-[#6c757d] mt-2">
            Choose a therapist and book a session at your convenience.
          </p>
        </motion.div>

        {/* Confirmation */}
        {bookedMessage && (
          <div className="bg-[#d8e2dc] text-[#54402d] p-4 rounded-md text-center">
            {bookedMessage}
          </div>
        )}

        {/* Therapist List */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {therapistsData.map((therapist) => (
            <TherapistCard
              key={therapist.id}
              therapist={therapist}
              onBook={handleBooking}
            />
          ))}
        </div>

      </div>
    </div>
  );
};

export default TherapistAppointments;
