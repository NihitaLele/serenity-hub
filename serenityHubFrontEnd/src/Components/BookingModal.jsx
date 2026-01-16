import React from "react";
import { motion } from "framer-motion";

const BookingModal = ({
  therapist,
  selectedSlot,
  onClose,
  onConfirm,
}) => {
  if (!therapist) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-xl shadow-lg w-full max-w-md p-6"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-[#54402d]">
            Confirm Appointment
          </h3>
          <button
            onClick={onClose}
            className="text-xl text-[#6c757d] hover:text-[#54402d]"
          >
            ✕
          </button>
        </div>

        {/* Therapist Info */}
        <div className="mb-4">
          <p className="text-[#54402d] font-medium">
            {therapist.name}
          </p>
          <p className="text-sm text-[#6c757d]">
            {therapist.specialization}
          </p>
          <p className="text-sm text-[#6c757d]">
            Experience: {therapist.experience}
          </p>
        </div>

        {/* Slot */}
        <div className="mb-6">
          <p className="text-sm text-[#6c757d]">Selected Time Slot</p>
          <p className="font-semibold text-[#4f6f52] mt-1">
            {selectedSlot}
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button
            onClick={onClose}
            className="w-1/2 border border-[#d8e2dc] text-[#54402d] py-2 rounded-md hover:bg-[#faedcd] transition-all"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="w-1/2 bg-[#4f6f52] text-white py-2 rounded-md hover:bg-[#3f5c45] transition-all"
          >
            Confirm
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default BookingModal;
