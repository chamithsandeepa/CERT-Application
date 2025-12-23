import Image from "next/image";
import { Heart, Users, Lightbulb, HandHeart } from "lucide-react";

export default function WhoWeAre() {
  const values = [
    {
      id: 1,
      icon: Heart,
      title: "Compassion",
      description: "We care deeply about every person we serve",
    },
    {
      id: 2,
      icon: Users,
      title: "Unity",
      description: "We work together to create lasting change",
    },
    {
      id: 3,
      icon: Lightbulb,
      title: "Hope",
      description: "We inspire positive transformation in communities",
    },
    {
      id: 4,
      icon: HandHeart,
      title: "Kindness",
      description: "We serve with love and dedication",
    },
  ];

  return (
    <section className="bg-white py-12 lg:py-24 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Mobile & Tablet Layout */}
        <div className="lg:hidden text-center">
          {/* Small label */}
          <p className="text-[#F28C28] text-[12px] lg:text-sm font-semibold tracking-wider mb-2">
            WHO WE ARE
          </p>

          {/* Main Heading */}
          <h2 className="text-[16px] lg:text-[36px] font-bold text-[#0A3D4F] leading-tight mb-8 px-4">
            A Community United by Compassion
          </h2>

          {/* Image */}
          <div className="flex justify-center mb-8">
            <Image
              src="/we.png"
              alt="Community discussion illustration"
              width={300}
              height={300}
              className="w-full max-w-[280px]"
              priority
            />
          </div>

          {/* Description */}
          <div className="space-y-3 text-[12px] lg:text-[18px] text-[#6B7280] leading-relaxed mb-8 px-2">
            <p>
              CERT is a community-driven foundation created by young volunteers
              dedicated to helping people during hardships, emergencies, and
              disasters. We believe in the power of unity and compassion to
              transform lives.
            </p>
          </div>

          {/* Values */}
          <div className="space-y-4">
            {values.map((value) => {
              const IconComponent = value.icon;
              return (
                <div
                  key={value.id}
                  className="flex items-start gap-3 bg-white rounded-lg p-4 shadow-sm text-left"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FFF6ED] flex items-center justify-center shrink-0">
                    <IconComponent className="w-5 h-5 text-[#F28C28]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[14px] text-[#0A3D4F] mb-1">
                      {value.title}
                    </h4>
                    <p className="text-[12px] text-[#6B7280] leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:grid grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <div className="flex justify-center">
            <Image
              src="/we.png"
              alt="Community discussion illustration"
              width={520}
              height={520}
              className="w-full max-w-md"
              priority
            />
          </div>

          {/* Right Content */}
          <div className="font-inter">
            {/* Small label */}
            <p className="text-[#F28C28] text-sm font-medium tracking-widest mb-3">
              WHO WE ARE
            </p>

            {/* Main Heading */}
            <h2 className="text-[36px] font-semibold text-gray-900 leading-tight mb-6">
              A Community United by{" "}
              <span className="text-[#F28C28]">Compassion</span>
            </h2>

            {/* Description */}
            <div className="space-y-4 text-[18px] text-[#6B7280] leading-relaxed mb-10">
              <p>
                CERT – Kandy is a community-driven foundation created by young
                volunteers who believe no one should face hardship alone.
              </p>
              <p>
                We provide support during emergencies, disasters, and difficult
                times spreading hope and kindness across our community.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((value) => {
                const IconComponent = value.icon;
                return (
                  <div
                    key={value.id}
                    className="flex items-start gap-4 bg-[#FFF6ED] rounded-xl p-5"
                  >
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0">
                      <IconComponent className="w-5 h-5 text-[#F28C28] fill-[#F28C28]" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        {value.title}
                      </h4>
                      <p className="text-sm text-[#6B7280]">
                        {value.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
