"use client";

import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    text: "Verifiko completely changed how we approached fundraising. Within weeks, we connected with investors who genuinely understood our vision.",
    image: "https://randomuser.me/api/portraits/women/1.jpg",
    name: "Jessica Nguyen",
    role: "Founder, GreenPulse",
  },
  {
    text: "The short-form pitch feature is genius. We recorded a 45-second video and had three investor conversations within a day.",
    image: "https://randomuser.me/api/portraits/men/2.jpg",
    name: "Daniel Brooks",
    role: "CEO, Neural Flow AI",
  },
  {
    text: "As an investor, the discovery feed makes it effortless to find verified startups. The community validation gives me confidence in every deal.",
    image: "https://randomuser.me/api/portraits/women/3.jpg",
    name: "Sarah Chen",
    role: "Angel Investor",
  },
  {
    text: "The equity distribution toolkit saved us thousands in legal fees. Setting up our cap table took minutes instead of weeks.",
    image: "https://randomuser.me/api/portraits/men/4.jpg",
    name: "Marcus Taylor",
    role: "Co-founder, FinLedger",
  },
  {
    text: "Being verified on Verifiko opened doors we didn't know existed. Our credibility skyrocketed overnight in the investment community.",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
    name: "Priya Sharma",
    role: "Director, Harbour Health",
  },
  {
    text: "We raised our seed round entirely through Verifiko. The platform matched us with investors aligned to our mission in CleanTech.",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
    name: "Emma Rodriguez",
    role: "Founder, EcoVolt",
  },
  {
    text: "The investor matching algorithm is exceptional. Every recommendation has been relevant, saving me hours of due diligence.",
    image: "https://randomuser.me/api/portraits/men/7.jpg",
    name: "James Wilson",
    role: "Venture Partner",
  },
  {
    text: "Verifiko's community-first approach builds real trust. Knowing businesses are peer-validated makes investing feel secure.",
    image: "https://randomuser.me/api/portraits/women/8.jpg",
    name: "Aisha Patel",
    role: "Impact Investor",
  },
  {
    text: "From pitch to funded in under 30 days. Verifiko streamlined what used to be a painful, months-long process for our startup.",
    image: "https://randomuser.me/api/portraits/men/9.jpg",
    name: "Liam O'Connor",
    role: "CTO, WaveRider",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export function TestimonialsColumn({
  className,
  testimonials: items,
  duration = 10,
}: {
  className?: string;
  testimonials: typeof testimonials;
  duration?: number;
}) {
  return (
    <div className={className}>
      <motion.div
        animate={{ translateY: "-50%" }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[...new Array(2)].map((_, index) => (
          <React.Fragment key={index}>
            {items.map(({ text, image, name, role }, i) => (
              <div
                className="p-8 rounded-2xl border border-gray-200/60 bg-white shadow-sm hover:shadow-md hover:shadow-teal-500/5 transition-shadow max-w-xs w-full"
                key={i}
              >
                <p className="text-gray-700 leading-relaxed text-[15px]">{text}</p>
                <div className="flex items-center gap-3 mt-5">
                  <img
                    width={40}
                    height={40}
                    src={image}
                    alt={name}
                    className="h-10 w-10 rounded-full object-cover ring-2 ring-gray-100"
                  />
                  <div className="flex flex-col">
                    <span className="font-semibold text-gray-900 text-sm tracking-tight leading-5">
                      {name}
                    </span>
                    <span className="text-gray-400 text-xs leading-5 tracking-tight">
                      {role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="relative w-full py-20 sm:py-28 bg-white overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #e2e8f0 20%, #3ba8ab40 50%, #e2e8f0 80%, transparent 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-xl mx-auto mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-100 text-xs font-medium text-gray-600 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
            Testimonials
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight text-center mb-4">
            Trusted by{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #3ba8ab 0%, #6bc5c5 40%, #ff9f7f 100%)",
              }}
            >
              Founders & Investors
            </span>
          </h2>
          <p className="text-gray-500 text-lg text-center">
            See what the Verifiko community has to say about their experience.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn
            testimonials={secondColumn}
            className="hidden md:block"
            duration={19}
          />
          <TestimonialsColumn
            testimonials={thirdColumn}
            className="hidden lg:block"
            duration={17}
          />
        </div>
      </div>
    </section>
  );
}
