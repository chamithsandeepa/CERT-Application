"use client";

import Image from "next/image";
import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#who-we-are" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  const getInvolved = [
    { name: "Become a Volunteer", href: "/volunteer" },
    { name: "Request Help", href: "/request-help" },
    { name: "Emergency Response", href: "/emergency" },
    { name: "Join Us Online", href: "/join" },
  ];

  const supportUs = [
    { name: "Make a Donation", href: "/donate" },
    { name: "Corporate Partnership", href: "/partnership" },
    { name: "Sponsor A Mission", href: "/sponsor" },
    { name: "Spread The Word", href: "/spread" },
  ];

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    const element = document.getElementById(sectionId.replace("#", ""));
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <footer className="bg-[#0B303C] text-white py-16 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#F28C28] rounded-lg flex items-center justify-center">
                <Image src="/logo.png" alt="CERT Logo" width={32} height={32} />
              </div>
              <div className="font-poppins">
                <h3 className="text-[20px] font-bold">CERT</h3>
                <p className="text-[10px] opacity-80">
                  Community Empowerment Foundation
                </p>
              </div>
            </div>
            <p className="text-[14px] text-white/70 leading-relaxed font-poppins mb-6">
              A community-driven foundation created by volunteers who believe no
              one should face hardship alone.
            </p>

            {/* Social Media Icons */}
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F28C28] transition-colors flex items-center justify-center"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F28C28] transition-colors flex items-center justify-center"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F28C28] transition-colors flex items-center justify-center"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F28C28] transition-colors flex items-center justify-center"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[16px] font-semibold mb-6 font-poppins">
              Quick Links
            </h4>
            <ul className="space-y-3 font-poppins">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) =>
                      link.href.startsWith("#")
                        ? scrollToSection(e, link.href)
                        : null
                    }
                    className="text-[14px] text-white/70 hover:text-[#F28C28] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h4 className="text-[16px] font-semibold mb-6 font-poppins">
              Get Involved
            </h4>
            <ul className="space-y-3 font-poppins">
              {getInvolved.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-white/70 hover:text-[#F28C28] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Us */}
          <div>
            <h4 className="text-[16px] font-semibold mb-6 font-poppins">
              Support Us
            </h4>
            <ul className="space-y-3 font-poppins">
              {supportUs.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-white/70 hover:text-[#F28C28] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 font-poppins">
            <p className="text-[14px] text-white/60">
              © 2023 CERT – Kandy. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="text-[14px] text-white/60 hover:text-[#F28C28] transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-[14px] text-white/60 hover:text-[#F28C28] transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
