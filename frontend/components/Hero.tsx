"use client";

import Link from "next/link";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <motion.section
      className="relative min-h-screen flex items-center bg-cover bg-center"
      style={{ backgroundImage: "url(/hero.png)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-24 pt-10 lg:pt-0">
        <motion.div
          className="max-w-2xl text-white font-inter text-center lg:text-left mx-auto lg:mx-0"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
        >
          {/* Heading */}
          <motion.h1
            className="text-[30px] md:text-[50px] lg:text-[60px] font-bold leading-tight mb-4 lg:mb-6"
            variants={{
              hidden: { opacity: 0, y: 40 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            Together,
            <br />
            We Bring <span className="text-[#F28C28]">Hope</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            className="text-[12px] md:text-[16px] lg:text-[20px] text-white leading-relaxed mb-5 lg:mb-8 block"
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            We help families and children in need with compassion and care
            during their most challenging times.
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="flex gap-3 lg:gap-4 flex-col sm:flex-row justify-start"
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto"
            >
              <Link
                href="/volunteer"
                className="font-poppins px-6 lg:px-8 py-2.5 lg:py-3 bg-[#F28C28] text-white rounded-full lg:rounded-lg text-[12px] lg:text-[16px] font-medium hover:bg-orange-600 transition block text-center w-full"
              >
                Join As Volunteer
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto"
            >
              <Link
                href="/request-help"
                className="font-poppins px-6 lg:px-8 py-2.5 lg:py-3 bg-transparent text-white border-2 border-white rounded-full lg:rounded-lg text-[12px] lg:text-[16px] font-medium hover:bg-white hover:text-gray-900 transition block text-center w-full"
              >
                Request Help
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
