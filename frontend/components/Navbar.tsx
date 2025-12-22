"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav className="absolute top-0 left-0 w-full z-50 px-6 md:px-16 lg:px-24 py-6">
      <div className="max-w-7xl mx-auto relative flex items-center">
        {/* Logo (Left) */}
        <div className="flex items-center gap-3 font-poppins text-white">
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

        {/* Centered Navigation */}
        <ul className="absolute left-1/2 -translate-x-1/2 flex gap-10 font-poppins text-[16px]">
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
      </div>
    </nav>
  );
}