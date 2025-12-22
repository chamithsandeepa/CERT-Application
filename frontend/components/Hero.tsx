import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center bg-cover bg-center"
      style={{ backgroundImage: "url(/hero.png)" }}
    >
      {/* Overlay */}
      {/* <div className="absolute inset-0 bg-black/60" /> */}

      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-16 lg:px-24">
        <div className="max-w-2xl text-white font-inter">
          {/* Heading */}
          <h1 className="text-[60px] font-bold leading-tight mb-6">
            Together,
            <br />
            <span className="text-[#F28C28]">We Bring Hope</span>
          </h1>

          {/* Description */}
          <p className="text-[20px] text-[#C4BDB3] leading-relaxed mb-8 opacity-90">
            A volunteer foundation helping families and children in need <br />
            with compassion, care, and unity.
          </p>

          {/* Buttons (Poppins only) */}
          <div className="flex gap-4 flex-wrap">
            <Link
              href="/volunteer"
              className="font-poppins px-8 py-3 bg-[#F28C28] text-white rounded-lg text-[16px] font-medium hover:bg-orange-600 transition"
            >
              Join As Volunteer
            </Link>

            <Link
              href="/request-help"
              className="font-poppins px-8 py-3 bg-white text-gray-900 rounded-lg text-[16px] font-medium hover:bg-gray-100 transition"
            >
              Request Help
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
