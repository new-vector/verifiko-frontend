"use client"

import { useState, useCallback } from "react"
import {
  motion,
  useMotionValue,
  useTransform,
  AnimatePresence,
  type PanInfo,
} from "framer-motion"

/* ------------------------------------------------------------------ */
/*  Mock business data                                                 */
/* ------------------------------------------------------------------ */
interface Business {
  id: number
  name: string
  industry: string
  location: string
  logo: string
  logoColor: string
  pitch: string
  fundingGoal: string
  equityOffered: string
  raised: string
  backers: number
  verified: boolean
  tags: string[]
}

const businesses: Business[] = [
  {
    id: 1,
    name: "Neural Flow AI",
    industry: "Artificial Intelligence",
    location: "Sydney, NSW",
    logo: "NF",
    logoColor: "from-blue-500 to-indigo-600",
    pitch:
      "AI-powered analytics platform helping Australian SMBs make data-driven decisions with real-time insights and predictive modelling.",
    fundingGoal: "$250,000",
    equityOffered: "15%",
    raised: "$187,500",
    backers: 142,
    verified: true,
    tags: ["AI/ML", "SaaS", "B2B"],
  },
  {
    id: 2,
    name: "GreenPulse Energy",
    industry: "Clean Energy",
    location: "Melbourne, VIC",
    logo: "GP",
    logoColor: "from-emerald-500 to-green-600",
    pitch:
      "Next-gen solar micro-inverters that increase panel efficiency by 35%. Already deployed across 200+ Australian rooftops.",
    fundingGoal: "$500,000",
    equityOffered: "10%",
    raised: "$320,000",
    backers: 89,
    verified: true,
    tags: ["CleanTech", "Hardware", "B2C"],
  },
  {
    id: 3,
    name: "Harbour Health",
    industry: "HealthTech",
    location: "Brisbane, QLD",
    logo: "HH",
    logoColor: "from-rose-500 to-pink-600",
    pitch:
      "Telehealth platform connecting rural communities with specialist doctors. 15,000 consultations completed in the first year.",
    fundingGoal: "$350,000",
    equityOffered: "12%",
    raised: "$210,000",
    backers: 204,
    verified: true,
    tags: ["Health", "Platform", "Impact"],
  },
  {
    id: 4,
    name: "WaveRider Surf Co",
    industry: "Consumer Products",
    location: "Gold Coast, QLD",
    logo: "WR",
    logoColor: "from-cyan-500 to-blue-500",
    pitch:
      "Sustainable surfboard brand using recycled ocean plastics. Featured in Vogue and GQ, now expanding to Asia-Pacific markets.",
    fundingGoal: "$150,000",
    equityOffered: "20%",
    raised: "$95,000",
    backers: 312,
    verified: false,
    tags: ["Sustainability", "D2C", "Lifestyle"],
  },
  {
    id: 5,
    name: "FinLedger",
    industry: "FinTech",
    location: "Perth, WA",
    logo: "FL",
    logoColor: "from-amber-500 to-orange-600",
    pitch:
      "Blockchain-based compliance & auditing tool for small accounting firms. Reduces audit time by 60%.",
    fundingGoal: "$400,000",
    equityOffered: "8%",
    raised: "$280,000",
    backers: 67,
    verified: true,
    tags: ["Blockchain", "FinTech", "B2B"],
  },
]

/* ------------------------------------------------------------------ */
/*  Single swipeable card                                              */
/* ------------------------------------------------------------------ */
const SWIPE_THRESHOLD = 120

function SwipeCard({
  business,
  onSwipe,
  isTop,
  stackIndex,
}: {
  business: Business
  onSwipe: (dir: "left" | "right") => void
  isTop: boolean
  stackIndex: number
}) {
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-300, 0, 300], [-18, 0, 18])
  const investOpacity = useTransform(x, [0, SWIPE_THRESHOLD], [0, 1])
  const passOpacity = useTransform(x, [-SWIPE_THRESHOLD, 0], [1, 0])

  const handleDragEnd = useCallback(
    (_: unknown, info: PanInfo) => {
      if (Math.abs(info.offset.x) > SWIPE_THRESHOLD) {
        onSwipe(info.offset.x > 0 ? "right" : "left")
      }
    },
    [onSwipe]
  )

  // Progress bar width
  const raisedNum = parseInt(business.raised.replace(/[$,]/g, ""))
  const goalNum = parseInt(business.fundingGoal.replace(/[$,]/g, ""))
  const progress = Math.min((raisedNum / goalNum) * 100, 100)

  return (
    <motion.div
      initial={{ scale: 1 - stackIndex * 0.05, y: stackIndex * 8, opacity: stackIndex > 2 ? 0 : 1 }}
      animate={{ scale: 1 - stackIndex * 0.05, y: stackIndex * 8, opacity: stackIndex > 2 ? 0 : 1 }}
      exit={{
        x: x.get() > 0 ? 400 : -400,
        opacity: 0,
        rotate: x.get() > 0 ? 25 : -25,
        transition: { duration: 0.4, ease: "easeIn" },
      }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={isTop ? handleDragEnd : undefined}
      style={{ x: isTop ? x : 0, rotate: isTop ? rotate : 0 }}
      className={`absolute inset-0 rounded-2xl bg-white border border-gray-200/80 shadow-xl shadow-black/5 overflow-hidden ${
        isTop ? "cursor-grab active:cursor-grabbing z-30" : ""
      }`}
    >
      {/* Invest overlay */}
      {isTop && (
        <motion.div
          style={{ opacity: investOpacity }}
          className="absolute inset-0 z-40 bg-emerald-500/10 flex items-center justify-center pointer-events-none rounded-2xl"
        >
          <div className="px-6 py-3 rounded-xl border-4 border-emerald-500 text-emerald-600 text-2xl font-bold rotate-[-15deg]">
            INVEST ✓
          </div>
        </motion.div>
      )}

      {/* Pass overlay */}
      {isTop && (
        <motion.div
          style={{ opacity: passOpacity }}
          className="absolute inset-0 z-40 bg-red-500/10 flex items-center justify-center pointer-events-none rounded-2xl"
        >
          <div className="px-6 py-3 rounded-xl border-4 border-red-400 text-red-500 text-2xl font-bold rotate-[15deg]">
            PASS ✗
          </div>
        </motion.div>
      )}

      {/* Card content */}
      <div className="p-6 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${business.logoColor} flex items-center justify-center shadow-md`}>
              <span className="text-white text-sm font-bold">{business.logo}</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold text-gray-900">{business.name}</h3>
                {business.verified && (
                  <span className="px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-700 text-[10px] font-medium">
                    Verified
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-500">
                {business.industry} · {business.location}
              </p>
            </div>
          </div>
        </div>

        {/* Video-style banner */}
        <div className="relative rounded-xl overflow-hidden mb-4 h-32 bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center group">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: `linear-gradient(135deg, ${
                business.logoColor.includes("blue")
                  ? "#3b82f6"
                  : business.logoColor.includes("emerald")
                  ? "#10b981"
                  : business.logoColor.includes("rose")
                  ? "#f43f5e"
                  : business.logoColor.includes("cyan")
                  ? "#06b6d4"
                  : "#f59e0b"
              } 0%, transparent 100%)`,
            }}
          />
          <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform cursor-pointer">
            <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
              <path d="M2 1.5v15l12-7.5L2 1.5z" fill="#3ba8ab" />
            </svg>
          </div>
          <div className="absolute bottom-2 left-2 px-2 py-1 rounded-md bg-black/50 backdrop-blur-sm text-white text-xs font-medium">
            Short Pitch · 0:45
          </div>
        </div>

        {/* Pitch */}
        <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">
          {business.pitch}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {business.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg bg-gray-100 text-xs font-medium text-gray-600"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Funding progress */}
        <div className="mt-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-gray-900">
              {business.raised}{" "}
              <span className="text-gray-400 font-normal">/ {business.fundingGoal}</span>
            </span>
            <span className="text-sm font-medium text-teal-600">{business.equityOffered} equity</span>
          </div>
          <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
              className="h-full rounded-full"
              style={{
                background: "linear-gradient(90deg, #3ba8ab 0%, #6bc5c5 50%, #ff9f7f 100%)",
              }}
            />
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-gray-500">{business.backers} backers</span>
            <span className="text-xs text-gray-500">{Math.round(progress)}% funded</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  Exported Card Stack component                                      */
/* ------------------------------------------------------------------ */
export function SwipeableCards() {
  const [cards, setCards] = useState(businesses)
  const [swipedRight, setSwipedRight] = useState<Business[]>([])
  const [swipedLeft, setSwipedLeft] = useState<Business[]>([])

  const handleSwipe = useCallback(
    (dir: "left" | "right") => {
      const top = cards[0]
      if (!top) return

      if (dir === "right") setSwipedRight((p) => [...p, top])
      else setSwipedLeft((p) => [...p, top])

      setCards((prev) => prev.slice(1))
    },
    [cards]
  )

  const resetDeck = useCallback(() => {
    setCards(businesses)
    setSwipedRight([])
    setSwipedLeft([])
  }, [])

  return (
    <section className="relative w-full py-24 sm:py-32 bg-gradient-to-b from-white via-gray-50/50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-100 text-xs font-medium text-gray-600 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
            Discover Businesses
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight mb-4">
            Swipe to{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg, #3ba8ab 0%, #6bc5c5 40%, #ff9f7f 100%)",
              }}
            >
              Discover
            </span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Explore verified businesses looking for funding. Swipe right to invest, left to pass, just like finding a match.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Card stack */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative w-full max-w-[380px] h-[560px] mx-auto lg:mx-0"
          >
            {cards.length > 0 ? (
              <AnimatePresence>
                {cards
                  .slice(0, 3)
                  .reverse()
                  .map((biz, revIdx) => {
                    const stackIndex = Math.min(cards.length - 1, 2) - revIdx
                    return (
                      <SwipeCard
                        key={biz.id}
                        business={biz}
                        onSwipe={handleSwipe}
                        isTop={stackIndex === 0}
                        stackIndex={stackIndex}
                      />
                    )
                  })}
              </AnimatePresence>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-4"
              >
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                  </svg>
                </div>
                <p className="text-gray-500 font-medium">No more businesses</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={resetDeck}
                  className="px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors cursor-pointer"
                >
                  Reset Deck
                </motion.button>
              </motion.div>
            )}
          </motion.div>

          {/* Action buttons & stats */}
          <div className="flex-1 max-w-md">
            {/* Action buttons */}
            <div className="flex items-center justify-center gap-6 mb-10">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleSwipe("left")}
                className="w-16 h-16 rounded-full border-2 border-red-200 flex items-center justify-center bg-white shadow-lg shadow-red-500/5 hover:border-red-400 transition-colors cursor-pointer"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleSwipe("right")}
                className="w-16 h-16 rounded-full border-2 border-emerald-200 flex items-center justify-center bg-white shadow-lg shadow-emerald-500/5 hover:border-emerald-400 transition-colors cursor-pointer"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C9.5.5 6 1 4.5 3.5 2.5 6.5 3 10 12 18c9-8 9.5-11.5 7.5-14.5C18 1 14.5.5 12 2z" fill="#34d399" />
                </svg>
              </motion.button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="p-4 rounded-xl bg-white border border-gray-200/70 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M7 1C5.3.2 3 .5 1.8 2 .3 3.8.7 6.5 7 11c6.3-4.5 6.7-7.2 5.2-9C11 1.5 8.7.2 7 1z" fill="#10b981" />
                    </svg>
                  </div>
                  <span className="text-xs text-gray-500">Interested</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">{swipedRight.length}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="p-4 rounded-xl bg-white border border-gray-200/70 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round">
                      <path d="M3 3l8 8M11 3L3 11" />
                    </svg>
                  </div>
                  <span className="text-xs text-gray-500">Passed</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">{swipedLeft.length}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="p-4 rounded-xl bg-white border border-gray-200/70 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#3b82f6" strokeWidth="1.5">
                      <rect x="1" y="1" width="12" height="12" rx="2" /><path d="M4 7h6M7 4v6" />
                    </svg>
                  </div>
                  <span className="text-xs text-gray-500">Remaining</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">{cards.length}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="p-4 rounded-xl bg-white border border-gray-200/70 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-teal-100 flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#14b8a6" strokeWidth="1.5" strokeLinecap="round">
                      <circle cx="7" cy="7" r="6" /><path d="M7 4v3l2 2" />
                    </svg>
                  </div>
                  <span className="text-xs text-gray-500">Match Rate</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  {swipedRight.length + swipedLeft.length > 0
                    ? Math.round(
                        (swipedRight.length / (swipedRight.length + swipedLeft.length)) * 100
                      )
                    : 0}
                  %
                </p>
              </motion.div>
            </div>

            {/* Hint text */}
            <p className="text-center text-xs text-gray-400 mt-6">
              ← Drag cards left to pass · Drag right to invest →
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
