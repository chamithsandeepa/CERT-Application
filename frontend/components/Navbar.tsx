"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setIsMenuOpen(false); // Close menu after clicking
  };

  return (
    <>
      <nav className="relative lg:absolute top-0 left-0 w-full z-50 bg-white lg:bg-transparent px-6 md:px-16 lg:px-24 py-4 lg:py-6 shadow-md lg:shadow-none transition-colors duration-300">
        <div className="max-w-7xl mx-auto relative flex items-center justify-between">
          {/* Logo (Left) */}
          <div className="flex items-center gap-3 font-poppins text-black lg:text-white">
            <Image
              src="/logo.png"
              alt="CERT Logo"
              width={48}
              height={48}
              priority
            />
            <div className="leading-tight">
              <h1 className="text-[24px] font-bold">CERT</h1>
              <p className="text-[12px] font-normal opacity-90">
                Community Empowerment Foundation
              </p>
            </div>
          </div>

          {/* Desktop Navigation - Centered */}
          <ul className="hidden lg:flex absolute left-1/2 -translate-x-1/2 gap-10 font-poppins text-[16px]">
            <li>
              <Link
                href="#home"
                onClick={(e) => scrollToSection(e, "home")}
                className="text-white font-medium hover:text-orange-400 transition"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="#who-we-are"
                onClick={(e) => scrollToSection(e, "who-we-are")}
                className="text-white font-medium hover:text-orange-400 transition"
              >
                Volunteer
              </Link>
            </li>
            <li>
              <Link
                href="#services"
                onClick={(e) => scrollToSection(e, "services")}
                className="text-white font-medium hover:text-orange-400 transition"
              >
                Mission
              </Link>
            </li>
            <li>
              <Link
                href="#contact"
                onClick={(e) => scrollToSection(e, "contact")}
                className="text-white font-medium hover:text-orange-400 transition"
              >
                Contact
              </Link>
            </li>
          </ul>

          {/* Hamburger Menu Button (Mobile & Tablet) */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="lg:hidden z-50"
            aria-label="Open menu"
          >
            {/* Using inline style filter for the black icon on mobile if the image is white. 
                Assuming hum.png is white, we invert it for mobile (white bg).
                If hum.png is black, we don't inverted. 
                Let's assume standard white icon for transparent header -> needs invert on white bg */}
            <Image 
                src="/hum.png" 
                alt="Menu" 
                width={32} 
                height={32} 
                className="invert lg:invert-0" 
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-100 lg:hidden">
          {/* Dark overlay */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Menu Panel */}
          <div className="absolute right-0 top-0 h-full w-[70%] bg-[#0d3d4d] shadow-2xl">
            <div className="p-6">
              {/* Header with Logo and Close Button */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <Image
                    src="/logo.png"
                    alt="CERT Logo"
                    width={36}
                    height={36}
                  />
                  <span className="text-white font-bold text-[18px]">CERT</span>
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <Image src="/x.png" alt="Close" width={24} height={24} />
                </button>
              </div>

              {/* Menu Items */}
              <ul className="flex flex-col gap-6 font-poppins">
                <li>
                  <Link
                    href="#home"
                    onClick={(e) => scrollToSection(e, "home")}
                    className="text-white text-[16px] font-medium hover:text-orange-400 transition block"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="#who-we-are"
                    onClick={(e) => scrollToSection(e, "who-we-are")}
                    className="text-white text-[16px] font-medium hover:text-orange-400 transition block"
                  >
                    Volunteer
                  </Link>
                </li>
                <li>
                  <Link
                    href="#services"
                    onClick={(e) => scrollToSection(e, "services")}
                    className="text-white text-[16px] font-medium hover:text-orange-400 transition block"
                  >
                    Mission
                  </Link>
                </li>
                <li>
                  <Link
                    href="#contact"
                    onClick={(e) => scrollToSection(e, "contact")}
                    className="text-white text-[16px] font-medium hover:text-orange-400 transition block"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
