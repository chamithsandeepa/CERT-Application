"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, FileText, ChevronRight } from "lucide-react";
import { useState } from "react";
import RequestSupportModal from "./RequestSupportModal";

export default function ContactSupport() {
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);

  const contactOptions = [
    {
      id: 1,
      icon: Phone,
      title: "Call or WhatsApp",
      subtitle: "Mon-Fri 8am-8pm to 5pm",
      link: "tel:+94XXXXXXXX",
    },
    {
      id: 2,
      icon: Mail,
      title: "Email Us",
      subtitle: "We'll respond within 24 hours",
      link: "mailto:contact@certkandy.org",
    },
    {
      id: 3,
      icon: FileText,
      title: "Follow Our Journey",
      subtitle: "Stay updated on our missions",
      link: "#",
    },
  ];

  return (
    <>
      <section className="bg-[#FAF6F1] py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="font-poppins">
            {/* Small Label */}
            <p className="text-[#F28C28] text-sm font-medium tracking-widest mb-3">
              CONTACT SUPPORT
            </p>

            {/* Main Heading */}
            <h2 className="text-[36px] font-semibold text-gray-900 leading-tight mb-6">
              We're Here{" "}
              <span className="text-[#F28C28]">When You Need Us</span>
            </h2>

            {/* Description */}
            <p className="text-[18px] text-[#787878] leading-relaxed mb-10">
              Whether you need help, want to volunteer, or just want to connect
              — we're always ready to hear from you.
            </p>

            {/* Contact Options */}
            <div className="space-y-4 mb-8">
              {contactOptions.map((option) => {
                const IconComponent = option.icon;
                return (
                  <Link
                    key={option.id}
                    href={option.link}
                    className="flex items-center justify-between bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow group"
                  >
                    <div className="flex items-center gap-4">
                      {/* Icon */}
                      <div className="w-12 h-12 rounded-full bg-[#FFF6ED] flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-[#F28C28]" />
                      </div>

                      {/* Text */}
                      <div>
                        <h4 className="text-[18px] font-semibold text-gray-900 mb-1">
                          {option.title}
                        </h4>
                        <p className="text-[14px] text-[#787878]">
                          {option.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Arrow */}
                    <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-[#F28C28] group-hover:translate-x-1 transition-all" />
                  </Link>
                );
              })}
            </div>

            {/* Send Message Button */}
            <button
              onClick={() => setIsSupportModalOpen(true)}
              className="font-poppins px-10 py-4 bg-[#F28C28] text-white rounded-full text-[16px] font-medium hover:bg-orange-600 transition-colors shadow-md hover:shadow-lg"
            >
              Send Us a Message
            </button>
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <Image
              src="/hand.png"
              alt="Helping hands illustration"
              width={500}
              height={500}
              className="w-full max-w-lg"
              priority
            />
          </div>
        </div>
      </section>

      {/* Modal */}
      <RequestSupportModal
        isOpen={isSupportModalOpen}
        onClose={() => setIsSupportModalOpen(false)}
      />
    </>
  );
}
