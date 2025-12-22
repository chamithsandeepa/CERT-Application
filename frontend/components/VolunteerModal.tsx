"use client";

import { X } from "lucide-react";
import { useState } from "react";

interface VolunteerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VolunteerModal({
  isOpen,
  onClose,
}: VolunteerModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    contact: "",
    experience: "yes",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-xl bg-white rounded-[18px] shadow-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-[18px] font-semibold text-gray-900 font-poppins">
            Become a volunteer
          </h2>
          <button onClick={onClose}>
            <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {/* Name */}
          <div>
            <label className="block text-[14px] text-gray-700 font-medium mb-1 font-poppins">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full h-11 px-4 border border-gray-300 rounded-md text-[14px] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#F28C28]"
              required
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-[14px] text-gray-700 font-medium mb-1 font-poppins">
              Address <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your address"
              className="w-full h-11 px-4 border border-gray-300 rounded-md text-[14px] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#F28C28]"
              required
            />
          </div>

          {/* City */}
          <div>
            <label className="block text-[14px] text-gray-700 font-medium mb-1 font-poppins">
              Enter your city <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter your location"
              className="w-full h-11 px-4 border border-gray-300 rounded-md text-[14px] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#F28C28]"
              required
            />
          </div>

          {/* Contact */}
          <div>
            <label className="block text-[14px] text-gray-700 font-medium mb-1 font-poppins">
              Contact Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="Enter your contact number"
              className="w-full h-11 px-4 border border-gray-300 rounded-md text-[14px] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#F28C28]"
              required
            />
          </div>

          {/* Experience */}
          <div>
            <label className="block text-[14px] text-gray-700 font-medium mb-2 font-poppins">
              Previous Volunteer Experience{" "}
              <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center gap-6">
              {["yes", "no"].map((option) => (
                <label
                  key={option}
                  className="flex items-center gap-2 text-[14px] text-gray-700 font-poppins"
                >
                  <input
                    type="radio"
                    name="experience"
                    value={option}
                    checked={formData.experience === option}
                    onChange={handleChange}
                    className="accent-[#F28C28]"
                  />
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </label>
              ))}
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-[14px] text-gray-700 font-medium mb-1 font-poppins">
              How you can help <span className="text-red-500">*</span>
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Type how can you help................."
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-[14px] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#F28C28] resize-none"
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 h-11 bg-[#F28C28] text-white rounded-md text-[15px] font-medium hover:bg-orange-600 transition font-poppins"
            >
              Send
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-11 bg-gray-100 text-gray-700 rounded-md text-[15px] font-medium hover:bg-gray-200 transition font-poppins"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
