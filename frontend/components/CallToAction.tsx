"use client";

import { Users, HeartHandshake, Phone, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import VolunteerModal from "./VolunteerModal";
import RequestSupportModal from "./RequestSupportModal";

export default function CallToAction() {
  const [isVolunteerModalOpen, setIsVolunteerModalOpen] = useState(false);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);

  return (
    <>
      <section
        className="py-24 px-6 md:px-16 lg:px-24"
        style={{
          background: "linear-gradient(to right, #0E3A4A, #0B2F3C)",
        }}
      >
        <div className="max-w-5xl mx-auto text-center">
          {/* Main Heading */}
          <h2 className="text-[48px] font-semibold text-white leading-tight mb-6 font-poppins">
            Join Us In <span className="text-[#F28C28]">Spreading Hope</span>
          </h2>

          {/* Description */}
          <p className="text-[18px] text-white/90 leading-relaxed mb-10 font-poppins max-w-3xl mx-auto">
            Your time, kindness, and generosity can change someone's life.
            Become part of CERT – Kandy and help us build a stronger, more
            caring community.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => setIsVolunteerModalOpen(true)}
              className="font-poppins px-8 py-4 bg-white text-gray-900 rounded-full text-[16px] font-medium hover:bg-gray-100 transition-colors flex items-center gap-2"
            >
              <Users className="w-5 h-5" />
              Become a Volunteer
            </button>

            <button
              onClick={() => setIsSupportModalOpen(true)}
              className="font-poppins px-8 py-4 bg-[#F28C28] text-white rounded-full text-[16px] font-medium hover:bg-orange-600 transition-colors flex items-center gap-2"
            >
              <HeartHandshake className="w-5 h-5" />
              Request Support
            </button>
          </div>

          {/* Additional Message */}
          <p className="text-[16px] text-white/80 leading-relaxed mb-12 font-poppins max-w-3xl mx-auto">
            We love to hear from you. Whether you want to join, be helped, or
            give a gift, send us your kindness and love. Or just say hi.
            Together, let's keep making a change.
          </p>

          {/* Contact Information */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-white/90 font-poppins">
            {/* Phone */}
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5" />
              <span className="text-[16px]">+94 XX XXX XXXX</span>
            </div>

            {/* Email */}
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5" />
              <a
                href="mailto:contact@certkandy.org"
                className="text-[16px] hover:text-[#F28C28] transition-colors"
              >
                contact@certkandy.org
              </a>
            </div>

            {/* Location */}
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <span className="text-[16px]">Kandy, Sri Lanka</span>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <VolunteerModal
        isOpen={isVolunteerModalOpen}
        onClose={() => setIsVolunteerModalOpen(false)}
      />
      <RequestSupportModal
        isOpen={isSupportModalOpen}
        onClose={() => setIsSupportModalOpen(false)}
      />
    </>
  );
}
