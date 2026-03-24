'use client';

import { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
  Users,
  TrendingUp,
  Sliders,
  ChevronRight,
  Video,
  Shield,
  BarChart3,
  Handshake,
  type LucideIcon,
} from 'lucide-react';

// =========================================
// 1. CONFIGURATION & DATA TYPES
// =========================================

export type ShowcaseId = 'founders' | 'investors';

export interface FeatureMetric {
  label: string;
  value: number;
  icon: LucideIcon;
}

export interface ShowcaseData {
  id: ShowcaseId;
  label: string;
  title: string;
  description: string;
  colors: {
    gradient: string;
    glow: string;
    ring: string;
    barColor: string;
  };
  stats: {
    statusLabel: string;
    metric: number;
    metricLabel: string;
  };
  features: FeatureMetric[];
}

const SHOWCASE_DATA: Record<ShowcaseId, ShowcaseData> = {
  founders: {
    id: 'founders',
    label: 'For Founders',
    title: 'Build & Grow',
    description:
      'Create compelling pitches, distribute equity, and connect with a community that validates and amplifies your business. Verifiko gives founders every tool to go from idea to funded.',
    colors: {
      gradient: 'from-teal-500 to-emerald-700',
      glow: 'bg-teal-500',
      ring: 'border-l-teal-500/50',
      barColor: 'bg-teal-500',
    },
    stats: { statusLabel: 'Active Founders', metric: 2400, metricLabel: 'businesses on platform' },
    features: [
      { label: 'Pitch Reach', value: 92, icon: Video },
      { label: 'Verification Rate', value: 87, icon: Shield },
    ],
  },
  investors: {
    id: 'investors',
    label: 'For Investors',
    title: 'Discover & Invest',
    description:
      'Browse verified businesses through short-form videos, filter by industry and stage, and invest with confidence. From crowdfunding to private deals, find your next opportunity.',
    colors: {
      gradient: 'from-amber-500 to-orange-700',
      glow: 'bg-amber-500',
      ring: 'border-r-amber-500/50',
      barColor: 'bg-amber-500',
    },
    stats: { statusLabel: 'Active Investors', metric: 890, metricLabel: 'investors matching' },
    features: [
      { label: 'Match Accuracy', value: 94, icon: BarChart3 },
      { label: 'Deal Flow', value: 88, icon: Handshake },
    ],
  },
};

// =========================================
// 2. ANIMATION VARIANTS
// =========================================

const ANIMATIONS = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  },
  item: {
    hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { type: 'spring' as const, stiffness: 100, damping: 20 },
    },
    exit: { opacity: 0, y: -10, filter: 'blur(5px)' },
  },
  icon: (isFounders: boolean): Variants => ({
    initial: {
      opacity: 0,
      scale: 1.5,
      filter: 'blur(15px)',
      rotate: isFounders ? -30 : 30,
      x: isFounders ? -80 : 80,
    },
    animate: {
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      rotate: 0,
      x: 0,
      transition: { type: 'spring' as const, stiffness: 260, damping: 20 },
    },
    exit: {
      opacity: 0,
      scale: 0.6,
      filter: 'blur(20px)',
      transition: { duration: 0.25 },
    },
  }),
};

// =========================================
// 3. SUB-COMPONENTS
// =========================================

const BackgroundGlow = ({ isFounders }: { isFounders: boolean }) => (
  <>
    {/* Main glow that spills upward beyond the section */}
    <motion.div
      animate={{
        background: isFounders
          ? 'radial-gradient(ellipse 80% 60% at 30% 50%, rgba(59,168,171,0.12), transparent 70%)'
          : 'radial-gradient(ellipse 80% 60% at 70% 50%, rgba(245,158,11,0.12), transparent 70%)',
      }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0 -top-40 pointer-events-none"
    />
    {/* Secondary glow at the bottom */}
    <motion.div
      animate={{
        background: isFounders
          ? 'radial-gradient(circle at 20% 80%, rgba(59,168,171,0.08), transparent 50%)'
          : 'radial-gradient(circle at 80% 80%, rgba(245,158,11,0.08), transparent 50%)',
      }}
      transition={{ duration: 1, ease: 'easeOut' }}
      className="absolute inset-0 pointer-events-none"
    />
  </>
);

/* Founders icon: community/friends silhouettes */
function FoundersIcon() {
  return (
    <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
      {/* Center person */}
      <circle cx="100" cy="60" r="22" fill="#3ba8ab" opacity="0.9" />
      <path d="M60 140c0-22 18-40 40-40s40 18 40 40" stroke="#3ba8ab" strokeWidth="8" fill="none" opacity="0.9" />
      {/* Left person */}
      <circle cx="45" cy="75" r="16" fill="#6bc5c5" opacity="0.7" />
      <path d="M15 135c0-16.5 13.5-30 30-30s30 13.5 30 135" stroke="#6bc5c5" strokeWidth="6" fill="none" opacity="0.5" />
      {/* Right person */}
      <circle cx="155" cy="75" r="16" fill="#4db89a" opacity="0.7" />
      <path d="M125 135c0-16.5 13.5-30 30-30s30 13.5 30 135" stroke="#4db89a" strokeWidth="6" fill="none" opacity="0.5" />
      {/* Connection lines */}
      <line x1="67" y1="70" x2="80" y2="65" stroke="#3ba8ab" strokeWidth="2" opacity="0.3" strokeDasharray="4 4" />
      <line x1="133" y1="70" x2="120" y2="65" stroke="#3ba8ab" strokeWidth="2" opacity="0.3" strokeDasharray="4 4" />
    </svg>
  );
}

/* Investors icon: stock growth chart */
function InvestorsIcon() {
  return (
    <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
      {/* Grid lines */}
      <line x1="30" y1="160" x2="170" y2="160" stroke="#f59e0b" strokeWidth="2" opacity="0.2" />
      <line x1="30" y1="130" x2="170" y2="130" stroke="#f59e0b" strokeWidth="1" opacity="0.1" />
      <line x1="30" y1="100" x2="170" y2="100" stroke="#f59e0b" strokeWidth="1" opacity="0.1" />
      <line x1="30" y1="70" x2="170" y2="70" stroke="#f59e0b" strokeWidth="1" opacity="0.1" />
      {/* Growth line */}
      <path
        d="M30 150 L60 130 L80 135 L100 100 L120 85 L140 60 L160 40 L170 35"
        stroke="#f59e0b"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.9"
      />
      {/* Fill under the line */}
      <path
        d="M30 150 L60 130 L80 135 L100 100 L120 85 L140 60 L160 40 L170 35 L170 160 L30 160 Z"
        fill="url(#investGrad)"
        opacity="0.15"
      />
      <defs>
        <linearGradient id="investGrad" x1="100" y1="35" x2="100" y2="160" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f59e0b" />
          <stop offset="1" stopColor="#f59e0b" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Data points */}
      <circle cx="60" cy="130" r="4" fill="#f59e0b" opacity="0.8" />
      <circle cx="100" cy="100" r="4" fill="#f59e0b" opacity="0.8" />
      <circle cx="140" cy="60" r="5" fill="#f59e0b" />
      <circle cx="170" cy="35" r="6" fill="#f59e0b" />
      {/* Arrow head at the end */}
      <path d="M165 30 L170 35 L165 40" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

const ShowcaseVisual = ({ data, isFounders }: { data: ShowcaseData; isFounders: boolean }) => (
  <motion.div layout="position" className="relative group shrink-0">
    {/* Animated ring */}
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      className={`absolute inset-[-20%] rounded-full border border-dashed ${isFounders ? 'border-teal-500/15' : 'border-amber-500/15'} ${data.colors.ring}`}
    />
    <motion.div
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      className={`absolute inset-0 rounded-full bg-gradient-to-br ${data.colors.gradient} blur-2xl opacity-30`}
    />

    {/* Icon container */}
    <div className="relative h-64 w-64 md:h-[380px] md:w-[380px] rounded-full border border-gray-200/50 shadow-2xl shadow-black/5 flex items-center justify-center overflow-hidden bg-white/80 backdrop-blur-sm">
      <motion.div
        animate={{ y: [-8, 8, -8] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        className="relative z-10 w-3/5 h-3/5 flex items-center justify-center"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={data.id}
            variants={ANIMATIONS.icon(isFounders)}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full h-full"
          >
            {isFounders ? <FoundersIcon /> : <InvestorsIcon />}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>

    {/* Status label */}
    <motion.div layout="position" className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-gray-500 bg-white/90 px-4 py-2 rounded-full border border-gray-200/80 backdrop-blur shadow-sm">
        <span className={`h-1.5 w-1.5 rounded-full ${data.colors.glow} animate-pulse`} />
        {data.stats.statusLabel}
      </div>
    </motion.div>
  </motion.div>
);

const ShowcaseDetails = ({ data, isFounders }: { data: ShowcaseData; isFounders: boolean }) => {
  return (
    <motion.div
      variants={ANIMATIONS.container}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="flex flex-col items-center text-center justify-center h-full"
    >
      <motion.h2 variants={ANIMATIONS.item} className="text-sm font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">
        {data.label}
      </motion.h2>
      <motion.h1 variants={ANIMATIONS.item} className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-gray-900">
        {data.title}
      </motion.h1>
      <motion.p variants={ANIMATIONS.item} className="text-gray-500 mb-6 max-w-sm leading-relaxed mx-auto">
        {data.description}
      </motion.p>

      {/* Metric */}
      <motion.div variants={ANIMATIONS.item} className="flex items-center gap-3 text-gray-500">
        {isFounders ? <Users size={16} /> : <TrendingUp size={16} />}
        <span className="text-sm font-medium">{data.stats.metric.toLocaleString()} {data.stats.metricLabel}</span>
      </motion.div>
    </motion.div>
  );
};

const Switcher = ({ activeId, onToggle }: { activeId: ShowcaseId; onToggle: (id: ShowcaseId) => void }) => {
  const options: { id: ShowcaseId; label: string }[] = [
    { id: 'founders', label: 'Founders' },
    { id: 'investors', label: 'Investors' },
  ];

  return (
    <div className="flex justify-center z-50 mb-8">
      <motion.div layout className="flex items-center gap-1 p-1.5 rounded-full bg-gray-100/90 backdrop-blur-2xl border border-gray-200/80 shadow-lg shadow-black/5">
        {options.map((opt) => (
          <motion.button
            key={opt.id}
            onClick={() => onToggle(opt.id)}
            whileTap={{ scale: 0.96 }}
            className="relative w-28 h-12 rounded-full flex items-center justify-center text-sm font-medium focus:outline-none cursor-pointer"
          >
            {activeId === opt.id && (
              <motion.div
                layoutId="showcase-surface"
                className="absolute inset-0 rounded-full bg-white shadow-sm border border-gray-200/60"
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              />
            )}
            <span className={`relative z-10 transition-colors duration-300 ${activeId === opt.id ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}>
              {opt.label}
            </span>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
};

// =========================================
// 4. MAIN COMPONENT
// =========================================

export default function FoundersInvestorsShowcase() {
  const [activeSide, setActiveSide] = useState<ShowcaseId>('founders');
  const currentData = SHOWCASE_DATA[activeSide];
  const isFounders = activeSide === 'founders';

  return (
    <section className="relative w-full bg-white overflow-visible py-20 sm:py-28">
      <BackgroundGlow isFounders={isFounders} />

      <div className="relative z-10 w-full px-6 max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-100 text-xs font-medium text-gray-600 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
            Built for Everyone
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight mb-4">
            Whether You&apos;re{" "}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #3ba8ab 0%, #6bc5c5 40%, #ff9f7f 100%)" }}>
              Building or Backing
            </span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Verifiko serves both sides of the funding equation with purpose-built tools.
          </p>
        </motion.div>

        <Switcher activeId={activeSide} onToggle={setActiveSide} />

        <motion.div
          layout
          transition={{ type: 'spring', bounce: 0, duration: 0.9 }}
          className={`flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 lg:gap-36 w-full ${
            isFounders ? 'md:flex-row' : 'md:flex-row-reverse'
          }`}
        >
          <ShowcaseVisual data={currentData} isFounders={isFounders} />

          <motion.div layout="position" className="w-full max-w-md">
            <AnimatePresence mode="wait">
              <ShowcaseDetails key={activeSide} data={currentData} isFounders={isFounders} />
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
