import Image from "next/image";
import { Heart, Users, Lightbulb, HandHeart } from "lucide-react";

export default function WhoWeAre() {
  const values = [
    {
      id: 1,
      icon: Heart,
      title: "Compassion",
      description: "We care deeply",
    },
    {
      id: 2,
      icon: Users,
      title: "Unity",
      description: "We work together",
    },
    {
      id: 3,
      icon: Lightbulb,
      title: "Hope",
      description: "We inspire change",
    },
    {
      id: 4,
      icon: HandHeart,
      title: "Kindness",
      description: "We serve with love",
    },
  ];

  return (
    <section className="bg-white py-24 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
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
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                    <IconComponent className="w-5 h-5 text-[#F28C28] fill-[#F28C28]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{value.title}</h4>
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
    </section>
  );
}
