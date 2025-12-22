import Image from "next/image";

export default function OurStory() {
  const milestones = [
    {
      id: 1,
      icon: "/icon1.png",
      title: "Growing",
      subtitle: "Community",
      description: "Hundreds of lives touched in the Kandy district.",
    },
    {
      id: 2,
      icon: "/icon2.png",
      title: "Ready",
      subtitle: "To Serve",
      description:
        "Prepared, equipped, and standing in the front line of hope.",
    },
    {
      id: 3,
      icon: "/icon3.png",
      title: "Planning",
      subtitle: "Missions",
      description:
        "Ongoing activities and programs for long-lasting positive impact.",
    },
    {
      id: 4,
      icon: "/icon4.png",
      title: "Executing",
      subtitle: "Action",
      description:
        "Delivering real impact through coordinated relief efforts and sustained community support programs.",
    },
  ];

  return (
    <section className="bg-white py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* ===== Header ===== */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <p className="text-[#F28C28] text-xs tracking-[0.2em] font-medium mb-4 font-poppins">
            OUR STORY OF ACTION
          </p>

          <h2 className="text-[40px] font-semibold text-[#1E1E1E] mb-6 font-poppins">
            Building a Legacy of Hope
          </h2>

          <p className="text-[#7A7A7A] text-[15px] leading-relaxed font-poppins">
            We are a growing family of volunteers creating real and lasting
            positive change over time from a starting point of compassion and
            hope.
          </p>
        </div>

        {/* ===== Timeline (Desktop) ===== */}
        <div className="hidden lg:flex items-start justify-between">
          {milestones.map((item, index) => (
            <div key={item.id} className="flex items-start">
              {/* ===== Item ===== */}
              <div className="text-center w-65">
                {/* Icon */}
                <div className="flex justify-center mb-10">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={72}
                    height={72}
                    className="object-contain"
                  />
                </div>

                {/* Text */}
                <h3 className="text-[20px] font-semibold text-[#1E1E1E] mb-1 font-poppins">
                  {item.title}
                </h3>

                <p className="text-[#F28C28] text-[13px] font-medium mb-4 font-poppins">
                  {item.subtitle}
                </p>

                <p className="text-[#7A7A7A] text-[14px] leading-relaxed font-poppins">
                  {item.description}
                </p>
              </div>

              {/* ===== Connector Image ===== */}
              {index !== milestones.length - 1 && (
                <div className="flex items-center mt-8.5 mx-8">
                  <Image
                    src="/dot.png"
                    alt="timeline connector"
                    width={220}
                    height={16}
                    className="object-contain"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ===== Mobile Layout ===== */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-14">
          {milestones.map((item) => (
            <div key={item.id} className="text-center">
              <div className="flex justify-center mb-6">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>

              <h3 className="text-[20px] font-semibold text-[#1E1E1E] mb-1 font-poppins">
                {item.title}
              </h3>

              <p className="text-[#F28C28] text-[13px] font-medium mb-4 font-poppins">
                {item.subtitle}
              </p>

              <p className="text-[#7A7A7A] text-[14px] leading-relaxed font-poppins">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
