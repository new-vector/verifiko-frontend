"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/ui/navbar"
import { HeroSection } from "@/components/ui/hero-section-with-smooth-bg-shader"
import FoundersInvestorsShowcase from "@/components/ui/spatial-showcase"
import TestimonialsSection from "@/components/ui/testimonials-section"

/* ------------------------------------------------------------------ */
/*  Feature data                                                       */
/* ------------------------------------------------------------------ */
const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
    title: "Short-Form Video Pitches",
    description:
      "Businesses create engaging 45-second pitch videos that showcase their vision, traction, and team. Investors browse a TikTok-style feed to discover opportunities in seconds.",
    gradient: "from-teal-500/10 to-cyan-500/10",
    iconBg: "bg-teal-100 text-teal-600",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    title: "Equity Distribution Toolkit",
    description:
      "A dynamic toolkit that simplifies equity distribution for both startups and established businesses. Set terms, manage cap tables, and distribute shares, all in one place.",
    gradient: "from-indigo-500/10 to-purple-500/10",
    iconBg: "bg-indigo-100 text-indigo-600",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /><path d="M11 8v6M8 11h6" />
      </svg>
    ),
    title: "Investor Discovery",
    description:
      "Our matching algorithm connects businesses with the right investors. Filter by industry, stage, region, and funding range to find your perfect match across Australia.",
    gradient: "from-orange-500/10 to-amber-500/10",
    iconBg: "bg-orange-100 text-orange-600",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Community Validation",
    description:
      "The community votes, reviews, and validates businesses, building trust and social proof. Verified badges signal credibility to serious investors.",
    gradient: "from-emerald-500/10 to-green-500/10",
    iconBg: "bg-emerald-100 text-emerald-600",
  },
]

const howItWorks = [
  {
    step: "01",
    title: "Create Your Profile",
    description: "Set up your business page with key metrics, team info, and a compelling pitch video.",
  },
  {
    step: "02",
    title: "Get Verified",
    description: "Our community reviews and validates your business, earning you the trusted Verified badge.",
  },
  {
    step: "03",
    title: "Connect & Fund",
    description: "Investors discover your pitch, contact you directly, or invest through crowdfunding.",
  },
]

/* ------------------------------------------------------------------ */
/*  Home page                                                          */
/* ------------------------------------------------------------------ */
export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero with mesh gradient */}
      <HeroSection
        title="Empowering Businesses to"
        highlightText="Secure Funding"
        buttonText="Get Started"
        colors={["#3ba8ab", "#6bc5c5", "#ff9f7f", "#ffc4a0", "#4db89a", "#b8e86e"]}
        distortion={1.2}
        swirl={0.6}
        speed={0.42}
        offsetX={0.08}
        veilOpacity="bg-white/10"
        fontFamily="Satoshi, sans-serif"
        fontWeight={500}
      />

      {/* Features grid */}
      <section id="features" className="relative w-full py-24 sm:py-32 bg-white overflow-hidden">
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background: "linear-gradient(90deg, transparent 0%, #e2e8f0 20%, #3ba8ab40 50%, #e2e8f0 80%, transparent 100%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-100 text-xs font-medium text-gray-600 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
              Core Features
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight mb-4">
              Everything You Need to{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(135deg, #3ba8ab 0%, #6bc5c5 40%, #ff9f7f 100%)",
                }}
              >
                Succeed
              </span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              From pitching to funding, our platform provides every tool businesses and investors need to connect and grow.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                  delay: i * 0.1,
                }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`group p-6 sm:p-8 rounded-2xl bg-gradient-to-br ${feat.gradient} border border-gray-200/60 hover:border-gray-300/80 hover:shadow-lg hover:shadow-black/5 transition-all duration-300`}
              >
                <div className={`w-12 h-12 rounded-xl ${feat.iconBg} flex items-center justify-center mb-5`}>
                  {feat.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-gray-950">
                  {feat.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="relative w-full py-24 sm:py-32 bg-white overflow-visible">
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background: "linear-gradient(90deg, transparent 0%, #e2e8f0 20%, #3ba8ab40 50%, #e2e8f0 80%, transparent 100%)",
          }}
        />

        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-100 text-xs font-medium text-gray-600 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight mb-4">
              Three Steps to{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(135deg, #3ba8ab 0%, #6bc5c5 40%, #ff9f7f 100%)",
                }}
              >
                Funding
              </span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Getting funded on Verifiko is simple, transparent, and community-driven.
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-[27px] top-0 bottom-0 w-px bg-gradient-to-b from-teal-400 via-emerald-400 to-orange-300 hidden sm:block" />

            <div className="space-y-12">
              {howItWorks.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                    delay: i * 0.15,
                  }}
                  className="flex items-start gap-6"
                >
                  <div className="flex-shrink-0 relative">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-bold text-white shadow-lg"
                      style={{
                        background: "linear-gradient(135deg, #3ba8ab 0%, #6bc5c5 50%, #ff9f7f 100%)",
                      }}
                    >
                      {step.step}
                    </div>
                  </div>
                  <div className="pt-2">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founders / Investors showcase */}
      <FoundersInvestorsShowcase />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* CTA */}
      <section className="relative w-full py-24 sm:py-32 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #3ba8ab 0%, #6bc5c5 30%, #4db89a 60%, #ff9f7f 100%)",
          }}
        />
        <div className="absolute inset-0 bg-black/5" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-3xl mx-auto px-6 text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
            Join thousands of Australian businesses and investors already building the future together on Verifiko.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-xl text-sm font-medium text-gray-900 bg-white hover:bg-gray-50 transition-colors shadow-xl shadow-black/10 cursor-pointer"
            >
              Get Started Free
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-xl text-sm font-medium text-white border-2 border-white/30 hover:border-white/50 transition-colors cursor-pointer"
            >
              Talk to Sales
            </motion.button>
          </div>
        </motion.div>
      </section>
    </>
  )
}
