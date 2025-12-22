"use client";

import { X } from "lucide-react";
import { useState } from "react";

interface RequestSupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RequestSupportModal({
  isOpen,
  onClose,
}: RequestSupportModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    city: "",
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
    console.log("Support request:", formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-xl bg-white rounded-[18px] shadow-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-[18px] font-semibold text-gray-900 font-poppins">
            Request Support
          </h2>
          <button onClick={onClose}>
            <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {/* Name */}
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-1 font-poppins">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              className="w-full h-11 px-4 border border-gray-300 rounded-md text-[14px] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#F28C28]"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-1 font-poppins">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              className="w-full h-11 px-4 border border-gray-300 rounded-md text-[14px] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#F28C28]"
            />
          </div>

          {/* Contact Number */}
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-1 font-poppins">
              Contact Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="Enter your contact number"
              required
              className="w-full h-11 px-4 border border-gray-300 rounded-md text-[14px] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#F28C28]"
            />
          </div>

          {/* City */}
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-1 font-poppins">
              Enter your city <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter your location"
              required
              className="w-full h-11 px-4 border border-gray-300 rounded-md text-[14px] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#F28C28]"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-1 font-poppins">
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Type the request message................."
              rows={4}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-[14px] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#F28C28] resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 h-11 bg-[#F28C28] text-white rounded-md text-[15px] font-medium hover:bg-orange-600 transition font-poppins"
            >
              Send Request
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
