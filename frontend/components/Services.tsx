import Image from "next/image";

export default function OurServices() {
  const services = [
    {
      id: 1,
      logo: "/logo1.png",
      image: "/img1.png",
      title: "Emergency Relief",
      description:
        "Providing dry rations, clothing, and essential support for families affected by emergencies and disasters.",
    },
    {
      id: 2,
      logo: "/logo3.png",
      image: "/img2.png",
      title: "Child Assistance",
      description:
        "Helping children with school supplies, meals, and urgent needs to ensure they have a brighter future.",
    },
    {
      id: 3,
      logo: "/logo2.png",
      image: "/img3.png",
      title: "Community Support",
      description:
        "Supporting the elderly, low-income families, and anyone in crisis with compassion and care.",
    },
  ];

  return (
    <section className="bg-[#FAF6F1] py-24 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[#F28C28] text-sm font-medium tracking-widest mb-3 font-inter">
            OUR SERVICES
          </p>
          <h2 className="text-[36px] font-semibold text-gray-900 leading-tight font-inter">
            How We <span className="text-[#F28C28]">Serve</span> Our Community
          </h2>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
                {/* Logo - Same size as the circle was (48x48) */}
                <div className="absolute top-2 left-2">
                  <Image
                    src={service.logo}
                    alt={`${service.title} icon`}
                    width={75}
                    height={75}
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-[24px] font-semibold text-gray-900 mb-4 font-inter">
                  {service.title}
                </h3>
                <p className="text-[16px] text-[#6B7280] leading-relaxed font-inter">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
