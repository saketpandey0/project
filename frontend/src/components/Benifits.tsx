"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const BenefitsSection = () => {
  const benefitsData = [
    {
      image:
        "https://cdn.prod.website-files.com/64007488ac2f668174e03bc5/6635fd4e87385615246fe0a6__E7A4079-p-2000.jpg",
      title: "What We Offer",
      description:
        "A creative and continuously energizing experience designing iconic products and experiences. Our team is close-knit and enjoys collaborating with the world’s most ambitious clients. We work hard to support our employees with healthcare, opportunities to rest and refresh, and a flexible schedule.",
      items: [
        {
          title: "Health Coverage",
          description:
            "We cover 100% of most health, dental, and vision plans and contribute to spouse, partner, and dependent coverage.",
        },
        {
          title: "22 Days of PTO & Holidays",
          description:
            "New team members start at 10 days of PTO and 12 paid holidays, plus a separate sick day allowance.",
        },
        {
          title: "Paid Parental Leave",
          description:
            "We offer up to 8 weeks of fully-paid leave to primary and secondary caregivers, with flexible return options.",
        },
        {
          title: "401(k) Match",
          description:
            "We offer employees the opportunity to participate in a company 401(k) plan with a company matching program.",
        },
      ],
    },
    {
      image:
        "https://cdn.prod.website-files.com/64007488ac2f668174e03bc5/65160b33263c4c5a2fa51ecb_SarahLierzPhotography-8210-p-2000.jpg",
      title: "Life at Whipsaw",
      description:
        "The Whipsaw studio fosters collaborative camaraderie. There's a sense of calm creativity sparked with genuine appreciation for excellence and a deep respect for the craft of design.",
      items: [
        {
          title: "Collaborative Environment",
          description:
            "We believe that great ideas come from collaboration and teamwork. Our open office layout and regular team meetings encourage communication and idea-sharing.",
        },
        {
          title: "Creative Space",
          description:
            "Our studio is designed to foster creativity and innovation. We encourage experimentation and exploration, and provide ample space for brainstorming and ideation.",
        },
        {
          title: "Respect for Design",
          description:
            "We value the craft of design and strive to create experiences that are both beautiful and functional.",
        },
        {
          title: "Supportive Culture",
          description:
            "We foster a supportive culture where everyone feels valued and respected. We celebrate diversity and inclusivity.",
        },
      ],
    },
  ];

  return (
    <div className="w-full bg-white">
      {benefitsData.map((benefit, index) => (
        <section
          key={index}
          className={`flex flex-col ${
            index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
          } w-full py-20 md:py-28 px-6 sm:px-10 md:px-20 lg:px-32 gap-12 md:gap-16 items-start`}
        >
          {/* Left/Right Image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative w-full md:w-1/2 h-[400px] sm:h-[500px] md:h-[600px] overflow-hidden rounded-2xl"
          >
            <Image
              src={benefit.image}
              alt={benefit.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex flex-col w-full md:w-1/2 space-y-8 text-black"
          >
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-4">
                {benefit.title}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-gray-700">
                {benefit.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-4">
              {benefit.items.map((item, i) => (
                <div key={i}>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-700">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>
      ))}
    </div>
  );
};

export default BenefitsSection;
