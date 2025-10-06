"use client";

export default function ValueGrid() {
  const values = [
    {
      title: "Define the opportunity",
      text: "Our research and design process turns human insight into tangible results. By uncovering unmet user needs and creating experiences to meet them, our solutions help our clients create meaningful connections with their audience.",
    },
    {
      title: "Design exceptional experiences",
      text: "From early ideation of products, experiences, and brands to complete design & engineering refinement, we collaborate with our clients to accelerate their most pressing product challenges. We design exceptional experiences with lasting impact.",
    },
    {
      title: "Drive future landscapes",
      text: "The pursuit of future-oriented product innovation is at the heart of everything we do. We empower our clients to realize their potential by analyzing future landscapes and leveraging emerging themes to develop new products and services.",
    },
  ];

  return (
    <section className="bg-white text-black py-16 md:py-24 px-6 sm:px-10 md:px-20 lg:px-36">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
        {values.map((item, index) => (
          <div key={index}>
            <h3 className="text-2xl md:text-3xl font-semibold mb-4">{item.title}</h3>
            <p className="text-base md:text-lg leading-relaxed text-gray-700">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
