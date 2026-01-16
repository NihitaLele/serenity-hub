import React, { useState } from "react";
import BookingModal from "./BookingModal";

const TherapistCard = ({ therapist, onBook }) => {
  const [selectedSlot, setSelectedSlot] = useState("");
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <div className="bg-white p-6 rounded-xl shadow-sm space-y-4">
        <div>
          <h3 className="text-xl font-semibold text-[#54402d]">
            {therapist.name}
          </h3>
          <p className="text-sm text-[#6c757d]">
            {therapist.specialization}
          </p>
          <p className="text-sm text-[#6c757d]">
            Experience: {therapist.experience}
          </p>
        </div>

        {/* Slots */}
        <div>
          <p className="text-sm font-medium text-[#54402d] mb-2">
            Available Slots
          </p>
          <div className="flex flex-wrap gap-2">
            {therapist.availability.map((slot, index) => (
              <button
                key={index}
                onClick={() => setSelectedSlot(slot)}
                className={`px-3 py-1 text-sm rounded-md border transition-all
                  ${
                    selectedSlot === slot
                      ? "bg-[#4f6f52] text-white"
                      : "border-[#d8e2dc] text-[#54402d] hover:bg-[#faedcd]"
                  }
                `}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        {/* Book */}
        <button
          onClick={() => setOpenModal(true)}
          disabled={!selectedSlot}
          className={`w-full py-2 rounded-md font-semibold transition-all
            ${
              selectedSlot
                ? "bg-[#4f6f52] text-white hover:bg-[#3f5c45]"
                : "bg-[#e9ecef] text-[#6c757d] cursor-not-allowed"
            }
          `}
        >
          Book Appointment
        </button>
      </div>

      {/* Modal */}
      {openModal && (
        <BookingModal
          therapist={therapist}
          selectedSlot={selectedSlot}
          onClose={() => setOpenModal(false)}
          onConfirm={() => {
            onBook(therapist, selectedSlot);
            setOpenModal(false);
            setSelectedSlot("");
          }}
        />
      )}
    </>
  );
};

export default TherapistCard;
