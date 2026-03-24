"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const INJECTED_STYLES = `
  .gsap-reveal { visibility: hidden; }

  .film-grain {
      position: absolute; inset: 0; width: 100%; height: 100%;
      pointer-events: none; z-index: 50; opacity: 0.03; mix-blend-mode: overlay;
      background: url('data:image/svg+xml;utf8,<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><filter id="noiseFilter"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(%23noiseFilter)"/></svg>');
  }

  .bg-grid-theme {
      background-size: 60px 60px;
      background-image: 
          linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px);
      mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
      -webkit-mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
  }

  /* Hero text on white bg: dark with subtle shadow */
  .text-3d-matte {
      color: #0f172a;
      text-shadow: 
          0 10px 30px rgba(15,23,42,0.12), 
          0 2px 4px rgba(15,23,42,0.08);
  }

  .text-silver-matte {
      background: linear-gradient(180deg, #0f172a 0%, rgba(15,23,42,0.45) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transform: translateZ(0);
      filter: 
          drop-shadow(0px 10px 20px rgba(15,23,42,0.10)) 
          drop-shadow(0px 2px 4px rgba(15,23,42,0.06));
  }

  /* Inside the card: Silver/White text */
  .text-card-silver-matte {
      background: linear-gradient(180deg, #FFFFFF 0%, #A1A1AA 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transform: translateZ(0);
      filter: 
          drop-shadow(0px 12px 24px rgba(0,0,0,0.8)) 
          drop-shadow(0px 4px 8px rgba(0,0,0,0.6));
  }

  /* Verifiko gradient card (teal mint gradient) */
  .premium-depth-card {
      background: linear-gradient(145deg, #3ba8ab 0%, #4db89a 40%, #6bc5c5 70%, #3ba8ab 100%);
      box-shadow: 
          0 40px 100px -20px rgba(0, 0, 0, 0.5),
          0 20px 40px -20px rgba(0, 0, 0, 0.4),
          inset 0 1px 2px rgba(255, 255, 255, 0.3),
          inset 0 -2px 4px rgba(0, 0, 0, 0.2);
      border: 1px solid rgba(255, 255, 255, 0.15);
      position: relative;
  }

  .card-sheen {
      position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 50;
      background: radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.1) 0%, transparent 40%);
      mix-blend-mode: screen; transition: opacity 0.3s ease;
  }

  .iphone-bezel {
      background-color: #111;
      box-shadow: 
          inset 0 0 0 2px #52525B, 
          inset 0 0 0 7px #000, 
          0 40px 80px -15px rgba(0,0,0,0.9),
          0 15px 25px -5px rgba(0,0,0,0.7);
      transform-style: preserve-3d;
  }

  .hardware-btn {
      background: linear-gradient(90deg, #404040 0%, #171717 100%);
      box-shadow: 
          -2px 0 5px rgba(0,0,0,0.8),
          inset -1px 0 1px rgba(255,255,255,0.15),
          inset 1px 0 2px rgba(0,0,0,0.8);
      border-left: 1px solid rgba(255,255,255,0.05);
  }
  
  .screen-glare {
      background: linear-gradient(110deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 45%);
  }

  .widget-depth {
      background: linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%);
      box-shadow: 
          0 10px 20px rgba(0,0,0,0.3),
          inset 0 1px 1px rgba(255,255,255,0.05),
          inset 0 -1px 1px rgba(0,0,0,0.5);
      border: 1px solid rgba(255,255,255,0.03);
  }

  .floating-ui-badge {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.02) 100%);
      backdrop-filter: blur(24px); 
      -webkit-backdrop-filter: blur(24px);
      box-shadow: 
          0 0 0 1px rgba(255, 255, 255, 0.15),
          0 25px 50px -12px rgba(0, 0, 0, 0.5),
          inset 0 1px 1px rgba(255,255,255,0.25),
          inset 0 -1px 1px rgba(0,0,0,0.3);
  }

  .btn-modern-light, .btn-modern-dark {
      transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
  }
  .btn-modern-light {
      background: linear-gradient(180deg, #FFFFFF 0%, #F1F5F9 100%);
      color: #0F172A;
      box-shadow: 0 0 0 1px rgba(0,0,0,0.05), 0 2px 4px rgba(0,0,0,0.1), 0 12px 24px -4px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,1), inset 0 -3px 6px rgba(0,0,0,0.06);
  }
  .btn-modern-light:hover {
      transform: translateY(-3px);
      box-shadow: 0 0 0 1px rgba(0,0,0,0.05), 0 6px 12px -2px rgba(0,0,0,0.15), 0 20px 32px -6px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,1), inset 0 -3px 6px rgba(0,0,0,0.06);
  }
  .btn-modern-light:active {
      transform: translateY(1px);
      background: linear-gradient(180deg, #F1F5F9 0%, #E2E8F0 100%);
      box-shadow: 0 0 0 1px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.1), inset 0 3px 6px rgba(0,0,0,0.1), inset 0 0 0 1px rgba(0,0,0,0.02);
  }
  .btn-modern-dark {
      background: linear-gradient(180deg, #27272A 0%, #18181B 100%);
      color: #FFFFFF;
      box-shadow: 0 0 0 1px rgba(255,255,255,0.1), 0 2px 4px rgba(0,0,0,0.6), 0 12px 24px -4px rgba(0,0,0,0.9), inset 0 1px 1px rgba(255,255,255,0.15), inset 0 -3px 6px rgba(0,0,0,0.8);
  }
  .btn-modern-dark:hover {
      transform: translateY(-3px);
      background: linear-gradient(180deg, #3F3F46 0%, #27272A 100%);
      box-shadow: 0 0 0 1px rgba(255,255,255,0.15), 0 6px 12px -2px rgba(0,0,0,0.7), 0 20px 32px -6px rgba(0,0,0,1), inset 0 1px 1px rgba(255,255,255,0.2), inset 0 -3px 6px rgba(0,0,0,0.8);
  }
  .btn-modern-dark:active {
      transform: translateY(1px);
      background: #18181B;
      box-shadow: 0 0 0 1px rgba(255,255,255,0.05), inset 0 3px 8px rgba(0,0,0,0.9), inset 0 0 0 1px rgba(0,0,0,0.5);
  }

  .progress-ring {
      transform: rotate(-90deg);
      transform-origin: center;
      stroke-dasharray: 402;
      stroke-dashoffset: 402;
      stroke-linecap: round;
  }
`;

/* ------------------------------------------------------------------ */
/*  Tinder-like swipeable cards inside the iPhone screen               */
/* ------------------------------------------------------------------ */
interface SwipeBusiness {
  id: number;
  name: string;
  industry: string;
  logo: string;
  logoGradient: string;
  equity: string;
  goal: string;
  verified: boolean;
}

const SWIPE_BUSINESSES: SwipeBusiness[] = [
  { id: 1, name: "Neural Flow AI", industry: "AI · Sydney", logo: "NF", logoGradient: "from-blue-500 to-indigo-600", equity: "15%", goal: "$250K", verified: true },
  { id: 2, name: "GreenPulse", industry: "CleanTech · Melbourne", logo: "GP", logoGradient: "from-emerald-500 to-green-600", equity: "10%", goal: "$500K", verified: true },
  { id: 3, name: "Harbour Health", industry: "HealthTech · Brisbane", logo: "HH", logoGradient: "from-rose-500 to-pink-600", equity: "12%", goal: "$350K", verified: true },
  { id: 4, name: "WaveRider", industry: "D2C · Gold Coast", logo: "WR", logoGradient: "from-cyan-500 to-blue-500", equity: "20%", goal: "$150K", verified: false },
  { id: 5, name: "FinLedger", industry: "FinTech · Perth", logo: "FL", logoGradient: "from-amber-500 to-orange-600", equity: "8%", goal: "$400K", verified: true },
];

function PhoneSwipeUI() {
  const [cards, setCards] = useState(SWIPE_BUSINESSES);
  const [dragging, setDragging] = useState(false);
  const [dragX, setDragX] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0);

  const handleSwipe = useCallback((dir: "left" | "right") => {
    if (cards.length === 0) return;
    const el = cardRef.current;
    if (el) {
      el.style.transition = "transform 0.4s ease, opacity 0.4s ease";
      el.style.transform = `translateX(${dir === "right" ? 200 : -200}px) rotate(${dir === "right" ? 15 : -15}deg)`;
      el.style.opacity = "0";
      setTimeout(() => {
        setCards(prev => prev.slice(1));
        setDragX(0);
        if (el) {
          el.style.transition = "none";
          el.style.transform = "";
          el.style.opacity = "1";
        }
      }, 350);
    }
  }, [cards.length]);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    setDragging(true);
    startX.current = e.clientX;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragging) return;
    setDragX(e.clientX - startX.current);
  }, [dragging]);

  const onPointerUp = useCallback(() => {
    setDragging(false);
    if (Math.abs(dragX) > 60) {
      handleSwipe(dragX > 0 ? "right" : "left");
    } else {
      setDragX(0);
    }
  }, [dragX, handleSwipe]);

  const resetDeck = useCallback(() => {
    setCards(SWIPE_BUSINESSES);
    setDragX(0);
  }, []);

  const topCard = cards[0];
  const nextCard = cards[1];

  return (
    <div className="relative w-full h-full pt-12 px-3 pb-6 flex flex-col select-none">
      {/* Status bar */}
      <div className="phone-widget flex justify-between items-center mb-3 px-1">
        <div className="flex flex-col">
          <span className="text-[9px] text-white/40 uppercase tracking-widest font-bold">Discover</span>
          <span className="text-base font-bold tracking-tight text-white drop-shadow-md">Businesses</span>
        </div>
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-white text-[9px] font-bold shadow-lg shadow-black/50">V</div>
      </div>

      {/* Card stack area */}
      <div className="phone-widget relative flex-1 flex items-center justify-center">
        {cards.length > 0 ? (
          <>
            {/* Next card (behind) */}
            {nextCard && (
              <div className="absolute inset-2 rounded-xl bg-white/5 border border-white/10 transform scale-[0.95] translate-y-1" />
            )}
            {/* Top card */}
            <div
              ref={cardRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              className="absolute inset-2 rounded-xl bg-gradient-to-b from-white/10 to-white/5 border border-white/15 cursor-grab active:cursor-grabbing overflow-hidden touch-none"
              style={{
                transform: `translateX(${dragX}px) rotate(${dragX * 0.08}deg)`,
                transition: dragging ? "none" : "transform 0.3s ease",
              }}
            >
              {/* Invest/Pass overlays */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10" style={{ opacity: Math.max(0, dragX / 80) }}>
                <div className="px-3 py-1 rounded-lg border-2 border-emerald-400 text-emerald-400 text-sm font-bold -rotate-12">INVEST</div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10" style={{ opacity: Math.max(0, -dragX / 80) }}>
                <div className="px-3 py-1 rounded-lg border-2 border-red-400 text-red-400 text-sm font-bold rotate-12">PASS</div>
              </div>

              {/* Card content */}
              <div className="p-3 h-full flex flex-col">
                {/* Video banner */}
                <div className={`relative rounded-lg overflow-hidden h-20 mb-2 bg-gradient-to-br ${topCard.logoGradient} opacity-30 flex items-center justify-center`}>
                  <div className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center">
                    <svg width="10" height="12" viewBox="0 0 10 12" fill="none"><path d="M1 1v10l8-5-8-5z" fill="#3ba8ab"/></svg>
                  </div>
                </div>

                {/* Business info */}
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-7 h-7 rounded-md bg-gradient-to-br ${topCard.logoGradient} flex items-center justify-center`}>
                    <span className="text-white text-[8px] font-bold">{topCard.logo}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <p className="text-[11px] font-semibold text-white truncate">{topCard.name}</p>
                      {topCard.verified && <span className="text-[7px] px-1 py-0.5 rounded bg-emerald-500/30 text-emerald-300 font-medium">✓</span>}
                    </div>
                    <p className="text-[8px] text-white/50">{topCard.industry}</p>
                  </div>
                </div>

                {/* Metrics */}
                <div className="flex gap-2 mt-auto">
                  <div className="flex-1 p-1.5 rounded-lg bg-white/5 border border-white/10 text-center">
                    <p className="text-[10px] font-bold text-white">{topCard.goal}</p>
                    <p className="text-[7px] text-white/40">Goal</p>
                  </div>
                  <div className="flex-1 p-1.5 rounded-lg bg-white/5 border border-white/10 text-center">
                    <p className="text-[10px] font-bold text-teal-300">{topCard.equity}</p>
                    <p className="text-[7px] text-white/40">Equity</p>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center">
            <p className="text-white/40 text-[10px] mb-2">No more businesses</p>
            <button onClick={resetDeck} className="text-[9px] px-3 py-1 rounded-md bg-white/10 text-white/70 border border-white/10">Reset</button>
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="phone-widget flex items-center justify-center gap-4 mt-2">
        <button onClick={() => handleSwipe("left")} className="w-9 h-9 rounded-full border border-red-400/40 flex items-center justify-center bg-red-500/10 active:scale-90 transition-transform">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 2l8 8M10 2L2 10" stroke="#f87171" strokeWidth="1.5" strokeLinecap="round"/></svg>
        </button>
        <button onClick={() => handleSwipe("right")} className="w-9 h-9 rounded-full border border-emerald-400/40 flex items-center justify-center bg-emerald-500/10 active:scale-90 transition-transform">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1C4.5.2 2.5.5 1.5 2 .2 3.8.6 6 6 10c5.4-4 5.8-6.2 4.5-8C9.5.5 7.5.2 6 1z" fill="#34d399"/></svg>
        </button>
      </div>

      {/* Home indicator */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[100px] h-[4px] bg-white/20 rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.5)]" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main cinematic hero component                                      */
/* ------------------------------------------------------------------ */
export interface CinematicHeroProps extends React.HTMLAttributes<HTMLDivElement> {
  brandName?: string;
  tagline1?: string;
  tagline2?: string;
  cardHeading?: string;
  cardDescription?: React.ReactNode;
  metricValue?: number;
  metricLabel?: string;
  ctaHeading?: string;
  ctaDescription?: string;
}

export function CinematicHero({
  brandName = "Verifiko",
  tagline1 = "Discover businesses,",
  tagline2 = "fund the future.",
  cardHeading = "Investing, simplified.",
  cardDescription = <><span className="text-white font-semibold">Verifiko</span> connects investors with verified Australian businesses through short-form video pitches, community validation, and a seamless equity distribution toolkit.</>,
  metricValue = 2400,
  metricLabel = "Businesses",
  ctaHeading = "Start discovering.",
  ctaDescription = "Join thousands of Australian businesses and investors building the future together on Verifiko.",
  className,
  ...props
}: CinematicHeroProps) {

  const containerRef = useRef<HTMLDivElement>(null);
  const mainCardRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(0);

  // Mouse interaction
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (window.scrollY > window.innerHeight * 2) return;
      cancelAnimationFrame(requestRef.current);
      requestRef.current = requestAnimationFrame(() => {
        if (mainCardRef.current && mockupRef.current) {
          const rect = mainCardRef.current.getBoundingClientRect();
          mainCardRef.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
          mainCardRef.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
          const xVal = (e.clientX / window.innerWidth - 0.5) * 2;
          const yVal = (e.clientY / window.innerHeight - 0.5) * 2;
          gsap.to(mockupRef.current, { rotationY: xVal * 12, rotationX: -yVal * 12, ease: "power3.out", duration: 1.2 });
        }
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => { window.removeEventListener("mousemove", handleMouseMove); cancelAnimationFrame(requestRef.current); };
  }, []);

  // GSAP scroll timeline
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const ctx = gsap.context(() => {
      gsap.set(".text-track", { autoAlpha: 0, y: 60, scale: 0.85, filter: "blur(20px)", rotationX: -20 });
      gsap.set(".text-days", { autoAlpha: 1, clipPath: "inset(0 100% 0 0)" });
      gsap.set(".main-card", { y: window.innerHeight + 200, autoAlpha: 1 });
      gsap.set([".card-left-text", ".card-right-text", ".mockup-scroll-wrapper", ".floating-badge", ".phone-widget"], { autoAlpha: 0 });
      gsap.set(".cta-wrapper", { autoAlpha: 0, scale: 0.8, filter: "blur(30px)" });

      const introTl = gsap.timeline({ delay: 0.3 });
      introTl
        .to(".text-track", { duration: 1.8, autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", rotationX: 0, ease: "expo.out" })
        .to(".text-days", { duration: 1.4, clipPath: "inset(0 0% 0 0)", ease: "power4.inOut" }, "-=1.0");

      const scrollTl = gsap.timeline({
        scrollTrigger: { trigger: containerRef.current, start: "top top", end: "+=7000", pin: true, scrub: 1, anticipatePin: 1 },
      });

      scrollTl
        .to([".hero-text-wrapper", ".bg-grid-theme"], { scale: 1.15, filter: "blur(20px)", opacity: 0.2, ease: "power2.inOut", duration: 2 }, 0)
        .to(".main-card", { y: 0, ease: "power3.inOut", duration: 2 }, 0)
        .to(".main-card", { width: "100%", height: "100%", borderRadius: "0px", ease: "power3.inOut", duration: 1.5 })
        .fromTo(".mockup-scroll-wrapper",
          { y: 300, z: -500, rotationX: 50, rotationY: -30, autoAlpha: 0, scale: 0.6 },
          { y: 0, z: 0, rotationX: 0, rotationY: 0, autoAlpha: 1, scale: 1, ease: "expo.out", duration: 2.5 }, "-=0.8"
        )
        .fromTo(".phone-widget", { y: 40, autoAlpha: 0, scale: 0.95 }, { y: 0, autoAlpha: 1, scale: 1, stagger: 0.15, ease: "back.out(1.2)", duration: 1.5 }, "-=1.5")
        .fromTo(".floating-badge", { y: 100, autoAlpha: 0, scale: 0.7, rotationZ: -10 }, { y: 0, autoAlpha: 1, scale: 1, rotationZ: 0, ease: "back.out(1.5)", duration: 1.5, stagger: 0.2 }, "-=2.0")
        .fromTo(".card-left-text", { x: -50, autoAlpha: 0 }, { x: 0, autoAlpha: 1, ease: "power4.out", duration: 1.5 }, "-=1.5")
        .fromTo(".card-right-text", { x: 50, autoAlpha: 0, scale: 0.8 }, { x: 0, autoAlpha: 1, scale: 1, ease: "expo.out", duration: 1.5 }, "<")
        .to({}, { duration: 2.5 })
        .set(".hero-text-wrapper", { autoAlpha: 0 })
        .set(".cta-wrapper", { autoAlpha: 1 })
        .to({}, { duration: 1.5 })
        .to([".mockup-scroll-wrapper", ".floating-badge", ".card-left-text", ".card-right-text"], {
          scale: 0.9, y: -40, z: -200, autoAlpha: 0, ease: "power3.in", duration: 1.2, stagger: 0.05,
        })
        .to(".main-card", {
          width: isMobile ? "92vw" : "85vw", height: isMobile ? "92vh" : "85vh",
          borderRadius: isMobile ? "32px" : "40px", ease: "expo.inOut", duration: 1.8
        }, "pullback")
        .to(".cta-wrapper", { scale: 1, filter: "blur(0px)", ease: "expo.inOut", duration: 1.8 }, "pullback")
        .to(".main-card", { y: -window.innerHeight - 300, ease: "power3.in", duration: 1.5 });

    }, containerRef);
    return () => ctx.revert();
  }, [metricValue]);

  return (
    <div
      ref={containerRef}
      className={cn("relative w-screen h-screen overflow-hidden flex items-center justify-center bg-white text-foreground font-sans antialiased", className)}
      style={{ perspective: "1500px" }}
      {...props}
    >
      <style dangerouslySetInnerHTML={{ __html: INJECTED_STYLES }} />
      <div className="film-grain" aria-hidden="true" />
      <div className="bg-grid-theme absolute inset-0 z-0 pointer-events-none opacity-50" aria-hidden="true" />

      {/* Hero text, dark on white */}
      <div className="hero-text-wrapper absolute z-10 flex flex-col items-center justify-center text-center w-screen px-4 will-change-transform">
        <h1 className="text-track gsap-reveal text-3d-matte text-5xl md:text-7xl lg:text-[6rem] font-bold tracking-tight mb-2">
          {tagline1}
        </h1>
        <h1 className="text-days gsap-reveal text-silver-matte text-5xl md:text-7xl lg:text-[6rem] font-extrabold tracking-tighter">
          {tagline2}
        </h1>
      </div>

      {/* CTA, dark on white */}
      <div className="cta-wrapper absolute z-10 flex flex-col items-center justify-center text-center w-screen px-4 gsap-reveal pointer-events-auto will-change-transform">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight text-silver-matte">
          {ctaHeading}
        </h2>
        <p className="text-gray-500 text-lg md:text-xl mb-12 max-w-xl mx-auto font-light leading-relaxed">
          {ctaDescription}
        </p>
        <div className="flex flex-col sm:flex-row gap-6">
          <a href="#" className="btn-modern-light flex items-center justify-center gap-3 px-10 py-4 rounded-[1.25rem] group">
            <svg className="w-7 h-7 transition-transform group-hover:scale-105" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <div className="text-left">
              <div className="text-[10px] font-bold tracking-wider text-neutral-500 uppercase mb-[-2px]">Join the</div>
              <div className="text-xl font-bold leading-none tracking-tight">Forums</div>
            </div>
          </a>
        </div>
      </div>

      {/* The Verifiko gradient card */}
      <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none" style={{ perspective: "1500px" }}>
        <div
          ref={mainCardRef}
          className="main-card premium-depth-card relative overflow-hidden gsap-reveal flex items-center justify-center pointer-events-auto w-[92vw] md:w-[85vw] h-[92vh] md:h-[85vh] rounded-[32px] md:rounded-[40px]"
        >
          <div className="card-sheen" aria-hidden="true" />

          <div className="relative w-full h-full max-w-7xl mx-auto px-4 lg:px-12 flex flex-col justify-evenly lg:grid lg:grid-cols-3 items-center lg:gap-8 z-10 py-6 lg:py-0">

            {/* Brand name */}
            <div className="card-right-text gsap-reveal order-1 lg:order-3 flex justify-center lg:justify-end z-20 w-full">
              <h2 className="text-6xl md:text-[6rem] lg:text-[8rem] font-black uppercase tracking-tighter text-card-silver-matte lg:mt-0">
                {brandName}
              </h2>
            </div>

            {/* iPhone with Tinder swipe UI */}
            <div className="mockup-scroll-wrapper order-2 lg:order-2 relative w-full h-[380px] lg:h-[600px] flex items-center justify-center z-10" style={{ perspective: "1000px" }}>
              <div className="relative w-full h-full flex items-center justify-center transform scale-[0.65] md:scale-85 lg:scale-100">
                <div
                  ref={mockupRef}
                  className="relative w-[280px] h-[580px] rounded-[3rem] iphone-bezel flex flex-col will-change-transform"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Hardware buttons */}
                  <div className="absolute top-[120px] -left-[3px] w-[3px] h-[25px] hardware-btn rounded-l-md z-0" />
                  <div className="absolute top-[160px] -left-[3px] w-[3px] h-[45px] hardware-btn rounded-l-md z-0" />
                  <div className="absolute top-[220px] -left-[3px] w-[3px] h-[45px] hardware-btn rounded-l-md z-0" />
                  <div className="absolute top-[170px] -right-[3px] w-[3px] h-[70px] hardware-btn rounded-r-md z-0 scale-x-[-1]" />

                  {/* Screen */}
                  <div className="absolute inset-[7px] bg-[#050914] rounded-[2.5rem] overflow-hidden shadow-[inset_0_0_15px_rgba(0,0,0,1)] text-white z-10">
                    <div className="absolute inset-0 screen-glare z-40 pointer-events-none" />
                    {/* Dynamic Island */}
                    <div className="absolute top-[5px] left-1/2 -translate-x-1/2 w-[100px] h-[28px] bg-black rounded-full z-50 flex items-center justify-end px-3 shadow-[inset_0_-1px_2px_rgba(255,255,255,0.1)]">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)] animate-pulse" />
                    </div>
                    {/* Tinder swipe UI */}
                    <PhoneSwipeUI />
                  </div>
                </div>

                {/* Floating badges */}
                <div className="floating-badge absolute flex top-6 lg:top-12 left-[-15px] lg:left-[-80px] floating-ui-badge rounded-xl lg:rounded-2xl p-3 lg:p-4 items-center gap-3 lg:gap-4 z-30">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-gradient-to-b from-teal-500/20 to-teal-900/10 flex items-center justify-center border border-teal-400/30 shadow-inner">
                    <span className="text-base lg:text-xl drop-shadow-lg">🚀</span>
                  </div>
                  <div>
                    <p className="text-white text-xs lg:text-sm font-bold tracking-tight">324 Startups</p>
                    <p className="text-teal-200/50 text-[10px] lg:text-xs font-medium">Active today</p>
                  </div>
                </div>

                <div className="floating-badge absolute flex bottom-12 lg:bottom-20 right-[-15px] lg:right-[-80px] floating-ui-badge rounded-xl lg:rounded-2xl p-3 lg:p-4 items-center gap-3 lg:gap-4 z-30">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-gradient-to-b from-emerald-500/20 to-emerald-900/10 flex items-center justify-center border border-emerald-400/30 shadow-inner">
                    <span className="text-base lg:text-lg drop-shadow-lg">💰</span>
                  </div>
                  <div>
                    <p className="text-white text-xs lg:text-sm font-bold tracking-tight">$1.2M Raised</p>
                    <p className="text-emerald-200/50 text-[10px] lg:text-xs font-medium">This quarter</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card text */}
            <div className="card-left-text gsap-reveal order-3 lg:order-1 flex flex-col justify-center text-center lg:text-left z-20 w-full lg:max-w-none px-4 lg:px-0">
              <h3 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold mb-0 lg:mb-5 tracking-tight">
                {cardHeading}
              </h3>
              <p className="hidden md:block text-white/70 text-sm md:text-base lg:text-lg font-normal leading-relaxed mx-auto lg:mx-0 max-w-sm lg:max-w-none">
                {cardDescription}
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
