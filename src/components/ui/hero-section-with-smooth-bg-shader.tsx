"use client"

import { MeshGradient } from "@paper-design/shaders-react"
import { useEffect, useState } from "react"

interface HeroSectionProps {
  title?: string
  highlightText?: string
  description?: string
  buttonText?: string
  onButtonClick?: () => void
  colors?: string[]
  distortion?: number
  swirl?: number
  speed?: number
  offsetX?: number
  className?: string
  titleClassName?: string
  descriptionClassName?: string
  buttonClassName?: string
  maxWidth?: string
  veilOpacity?: string
  fontFamily?: string
  fontWeight?: number
}

export function HeroSection({
  title = "Intelligent AI Agents for",
  highlightText = "Smart Brands",
  description = "",
  buttonText = "Join Waitlist",
  onButtonClick,
  colors = ["#72b9bb", "#b5d9d9", "#ffd1bd", "#ffebe0", "#8cc5b8", "#dbf4a4"],
  distortion = 0.8,
  swirl = 0.6,
  speed = 0.42,
  offsetX = 0.08,
  className = "",
  titleClassName = "",
  descriptionClassName = "",
  buttonClassName = "",
  maxWidth = "max-w-6xl",
  veilOpacity = "bg-white/20 dark:bg-black/25",
  fontFamily = "Satoshi, sans-serif",
  fontWeight = 500,
}: HeroSectionProps) {
  const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const update = () =>
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  const handleButtonClick = () => {
    if (onButtonClick) {
      onButtonClick()
    }
  }

  return (
    <section className={`relative w-full min-h-screen overflow-hidden bg-background flex items-center justify-center ${className}`}>
      <div className="fixed inset-0 w-screen h-screen">
        {/* Static CSS gradient fallback, visible instantly, no JS required */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${colors[0]} 0%, ${colors[1]} 25%, ${colors[4]} 50%, ${colors[2]} 75%, ${colors[3]} 100%)`,
          }}
        />
        <div className={`absolute inset-0 pointer-events-none ${veilOpacity}`} />
        {mounted && (
          <div className="absolute inset-0 animate-[fadeIn_0.6s_ease-in-out]">
            <MeshGradient
              width={dimensions.width}
              height={dimensions.height}
              colors={colors}
              distortion={distortion}
              swirl={swirl}
              grainMixer={0}
              grainOverlay={0}
              speed={speed}
              offsetX={offsetX}
            />
          </div>
        )}
      </div>
      
      {/* Directional spotlight effect */}
      <div className="absolute inset-0 z-[5] pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(255,255,255,0.12) 0%, transparent 70%)",
      }} />

      <div className={`relative z-10 ${maxWidth} mx-auto px-6 w-full`}>
        <div className="text-center">
          <h1
            className={`text-balance text-4xl sm:text-5xl md:text-6xl xl:text-[80px] leading-tight sm:leading-tight md:leading-tight lg:leading-tight xl:leading-[1.1] mb-6 lg:text-7xl bg-clip-text text-transparent ${titleClassName}`}
            style={{
              fontFamily,
              fontWeight,
              backgroundImage: "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.65) 100%)",
              textShadow: "0 0 40px rgba(255,255,255,0.15), 0 2px 8px rgba(0,0,0,0.12)",
              WebkitTextStroke: "0.3px rgba(255,255,255,0.1)",
            }}
          >
            {title}{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.55) 100%)",
              }}
            >
              {highlightText}
            </span>
          </h1>
          {description && (
            <p className={`text-lg sm:text-xl text-white/80 text-pretty max-w-2xl mx-auto leading-relaxed mb-10 px-4 ${descriptionClassName}`}>
              {description}
            </p>
          )}
          <button
            onClick={handleButtonClick}
            className={`px-6 py-4 sm:px-8 sm:py-5 rounded-full bg-[rgba(50,50,50,0.85)] backdrop-blur-sm text-sm sm:text-base text-white/90 hover:bg-[rgba(50,50,50,0.95)] hover:text-white transition-all duration-200 cursor-pointer shadow-lg shadow-black/10 ${buttonClassName}`}
          >
            {buttonText}
          </button>
        </div>
      </div>
    </section>
  )
}
