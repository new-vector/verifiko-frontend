"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

/* ------------------------------------------------------------------ */
/*  Fake app-screen content rendered inside the 3-D iPhone             */
/* ------------------------------------------------------------------ */
function IPhoneScreen() {
  return (
    <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden flex flex-col text-[11px] leading-tight select-none">
      {/* Status bar */}
      <div className="flex items-center justify-between px-5 pt-3 pb-1 text-[10px] font-semibold text-gray-800">
        <span>9:41</span>
        <div className="flex gap-1 items-center">
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><rect x="0" y="3" width="3" height="7" rx="0.5" fill="#1d1d1f"/><rect x="4" y="2" width="3" height="8" rx="0.5" fill="#1d1d1f"/><rect x="8" y="1" width="3" height="9" rx="0.5" fill="#1d1d1f"/><rect x="12" y="0" width="2" height="10" rx="0.5" fill="#1d1d1f"/></svg>
          <svg width="16" height="10" viewBox="0 0 16 10" fill="none"><path d="M8 2C10.7 2 13.1 3.2 14.8 5.2L16 4C14 1.6 11.2 0 8 0S2 1.6 0 4L1.2 5.2C2.9 3.2 5.3 2 8 2Z" fill="#1d1d1f"/><path d="M8 6C9.5 6 10.8 6.6 11.8 7.6L13 6.4C11.6 5 9.9 4 8 4S4.4 5 3 6.4L4.2 7.6C5.2 6.6 6.5 6 8 6Z" fill="#1d1d1f"/><circle cx="8" cy="9" r="1.5" fill="#1d1d1f"/></svg>
          <svg width="22" height="10" viewBox="0 0 22 10" fill="none"><rect x="0" y="1" width="19" height="8" rx="1.5" stroke="#1d1d1f" strokeWidth="1"/><rect x="1.5" y="2.5" width="14" height="5" rx="0.5" fill="#34C759"/><rect x="20" y="3" width="2" height="4" rx="0.5" fill="#1d1d1f"/></svg>
        </div>
      </div>

      {/* App header */}
      <div className="px-4 pt-2 pb-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[13px] font-bold text-gray-900">Discover</p>
            <p className="text-gray-500 text-[9px]">Find your next investment</p>
          </div>
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center">
            <span className="text-white text-[10px] font-bold">V</span>
          </div>
        </div>
      </div>

      {/* Mini business card */}
      <div className="mx-3 rounded-xl overflow-hidden shadow-sm border border-gray-100 flex-1 flex flex-col">
        {/* Video-style thumbnail */}
        <div className="relative h-24 bg-gradient-to-br from-teal-500/80 via-emerald-400/60 to-amber-300/70">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-md">
              <svg width="10" height="12" viewBox="0 0 10 12" fill="none"><path d="M1 1.5v9l8-4.5-8-4.5z" fill="#3ba8ab"/></svg>
            </div>
          </div>
          <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md bg-black/40 backdrop-blur-sm text-white text-[8px] font-medium">
            0:45
          </div>
          <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded-md bg-emerald-500/90 text-white text-[8px] font-medium">
            Verified ✓
          </div>
        </div>

        {/* Business info */}
        <div className="p-3 flex-1 flex flex-col justify-between bg-white">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <div className="w-5 h-5 rounded-md bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <span className="text-white text-[7px] font-bold">AI</span>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-gray-900">Neural Flow AI</p>
                <p className="text-[8px] text-gray-500">Artificial Intelligence · Sydney</p>
              </div>
            </div>
            <p className="text-[8px] text-gray-600 line-clamp-2 mt-1">
              AI-powered analytics platform helping SMBs make data-driven decisions with real-time insights.
            </p>
          </div>

          {/* Metrics row */}
          <div className="flex items-center gap-2 mt-2 pt-2 border-t border-gray-100">
            <div className="flex-1 text-center">
              <p className="text-[9px] font-bold text-gray-900">$250K</p>
              <p className="text-[7px] text-gray-500">Goal</p>
            </div>
            <div className="w-px h-5 bg-gray-200" />
            <div className="flex-1 text-center">
              <p className="text-[9px] font-bold text-teal-600">15%</p>
              <p className="text-[7px] text-gray-500">Equity</p>
            </div>
            <div className="w-px h-5 bg-gray-200" />
            <div className="flex-1 text-center">
              <p className="text-[9px] font-bold text-gray-900">142</p>
              <p className="text-[7px] text-gray-500">Backers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Swipe hint */}
      <div className="flex items-center justify-center gap-6 py-3">
        <div className="w-9 h-9 rounded-full border-2 border-red-300 flex items-center justify-center">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 1l10 10M11 1L1 11" stroke="#f87171" strokeWidth="1.5" strokeLinecap="round"/></svg>
        </div>
        <div className="w-9 h-9 rounded-full border-2 border-amber-300 flex items-center justify-center">
          <svg width="14" height="12" viewBox="0 0 14 12" fill="none"><path d="M1 6l2 2 4-4" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M8 6l2 2 3-4" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <div className="w-9 h-9 rounded-full border-2 border-emerald-400 flex items-center justify-center">
          <svg width="14" height="12" viewBox="0 0 14 12" fill="none"><path d="M7 1C5.3.2 3 .5 1.8 2 .3 3.8.7 6.5 7 11c6.3-4.5 6.7-7.2 5.2-9C11 1.5 8.7.2 7 1z" fill="#34d399"/></svg>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  3-D iPhone frame wrapping the screen                               */
/* ------------------------------------------------------------------ */
function IPhone3D() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateY: -15, rotateX: 5 }}
      animate={{ opacity: 1, y: 0, rotateY: -8, rotateX: 4 }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
      className="relative"
      style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
    >
      {/* Glow behind phone */}
      <div
        className="absolute -inset-8 rounded-[3rem] opacity-40 blur-3xl -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(59,168,171,0.35), rgba(107,197,197,0.2), rgba(255,159,127,0.15), transparent 70%)",
        }}
      />

      {/* Phone body */}
      <div
        className="relative w-[260px] h-[530px] sm:w-[280px] sm:h-[570px] rounded-[2.5rem] p-[10px] bg-gradient-to-b from-gray-800 via-gray-900 to-black shadow-2xl shadow-black/30"
        style={{
          transformStyle: "preserve-3d",
          transform: "rotateY(-8deg) rotateX(4deg)",
        }}
      >
        {/* Side highlight */}
        <div className="absolute top-6 -left-[2px] w-[3px] h-16 bg-gradient-to-b from-gray-600 to-gray-700 rounded-full" />
        <div className="absolute top-24 -left-[2px] w-[3px] h-8 bg-gradient-to-b from-gray-600 to-gray-700 rounded-full" />
        <div className="absolute top-36 -left-[2px] w-[3px] h-8 bg-gradient-to-b from-gray-600 to-gray-700 rounded-full" />
        <div className="absolute top-20 -right-[2px] w-[3px] h-12 bg-gradient-to-b from-gray-600 to-gray-700 rounded-full" />

        {/* Notch / Dynamic Island */}
        <div className="absolute top-[10px] left-1/2 -translate-x-1/2 w-[90px] h-[26px] rounded-full bg-black z-20" />

        {/* Screen */}
        <div className="w-full h-full rounded-[2rem] overflow-hidden bg-white">
          <IPhoneScreen />
        </div>
      </div>

      {/* Floating glassmorphic cards around the phone */}
      <motion.div
        initial={{ opacity: 0, x: -30, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
        className="absolute -left-20 top-20 sm:-left-28 px-3 py-2 rounded-xl bg-white/80 backdrop-blur-md shadow-lg shadow-black/5 border border-white/60 z-10"
      >
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <div>
            <p className="text-[10px] font-semibold text-gray-900">Verified ✓</p>
            <p className="text-[8px] text-gray-500">Community trusted</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30, y: -20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 1.0, duration: 0.8, ease: "easeOut" }}
        className="absolute -right-16 bottom-32 sm:-right-24 px-3 py-2 rounded-xl bg-white/80 backdrop-blur-md shadow-lg shadow-black/5 border border-white/60 z-10"
      >
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1v10M1 6h10" stroke="#14b8a6" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </div>
          <div>
            <p className="text-[10px] font-semibold text-gray-900">$1.2M raised</p>
            <p className="text-[8px] text-gray-500">This quarter</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
        className="absolute -right-10 top-8 sm:-right-16 px-3 py-2 rounded-xl bg-white/80 backdrop-blur-md shadow-lg shadow-black/5 border border-white/60 z-10"
      >
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center">
            <span className="text-[10px]">🚀</span>
          </div>
          <div>
            <p className="text-[10px] font-semibold text-gray-900">324 Startups</p>
            <p className="text-[8px] text-gray-500">Active now</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  Hero section                                                       */
/* ------------------------------------------------------------------ */
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
}

export function FeaturesHero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 120])

  return (
    <section
      ref={ref}
      className="relative w-full min-h-screen bg-white flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Subtle background dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Gradient orb accents */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #3ba8ab 0%, transparent 70%)" }}
      />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #ff9f7f 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left: Copy */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="flex-1 text-center lg:text-left max-w-2xl"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-100 text-xs font-medium text-gray-600 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Platform Features
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-semibold leading-[1.1] tracking-tight text-gray-900 mb-6"
              style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif" }}
            >
              Empowering Businesses to{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(135deg, #3ba8ab 0%, #6bc5c5 40%, #ff9f7f 100%)",
                }}
              >
                Secure Funding
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg sm:text-xl text-gray-500 leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
            >
              Discover, pitch, and invest, all in one community-first platform
              built for Australian businesses and investors.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-7 py-3.5 rounded-xl text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors shadow-lg shadow-gray-900/10 cursor-pointer"
              >
                Get Started Free
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-7 py-3.5 rounded-xl text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
              >
                Watch Demo
              </motion.button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div variants={fadeUp} className="mt-10 flex items-center gap-6 justify-center lg:justify-start">
              <div className="flex -space-x-2">
                {["bg-teal-400", "bg-emerald-500", "bg-blue-500", "bg-purple-500"].map((c, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full ${c} border-2 border-white flex items-center justify-center text-white text-[10px] font-bold`}>
                    {["J", "A", "M", "S"][i]}
                  </div>
                ))}
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-gray-900">2,400+ businesses</p>
                <p className="text-xs text-gray-500">already on the platform</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: 3D iPhone */}
          <motion.div className="flex-shrink-0" style={{ y: phoneY }}>
            <IPhone3D />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
