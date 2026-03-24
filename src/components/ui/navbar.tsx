"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion"

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Discover", href: "/discover" },
  { label: "Forums", href: "#forums" },
]

export function Navbar() {
  const [detached, setDetached] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    setDetached(latest > 60)
  })

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false)
    }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{
          y: 0,
          opacity: 1,
          top: detached ? 16 : 0,
          left: detached ? 16 : 0,
          right: detached ? 16 : 0,
          borderRadius: detached ? 16 : 0,
        }}
        transition={{
          y: { type: "spring", stiffness: 120, damping: 20, delay: 0.1 },
          opacity: { duration: 0.4, delay: 0.1 },
          top: { type: "spring", stiffness: 200, damping: 25 },
          left: { type: "spring", stiffness: 200, damping: 25 },
          right: { type: "spring", stiffness: 200, damping: 25 },
          borderRadius: { type: "spring", stiffness: 200, damping: 25 },
        }}
        className={`fixed z-50 transition-shadow duration-300 ${
          detached
            ? "bg-white/95 shadow-lg shadow-black/5 border border-gray-200/60 backdrop-blur-xl"
            : "bg-white/80 backdrop-blur-md border-b border-gray-200/30"
        }`}
        style={{ position: "fixed" }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.a
              href="/"
              className="flex items-center gap-2 cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center">
                <span className="text-white text-sm font-bold">V</span>
              </div>
              <span className="text-lg font-semibold text-gray-900 tracking-tight">
                Verifiko
              </span>
            </motion.a>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.3 }}
                  className="relative px-4 py-2 text-sm font-medium text-gray-700 rounded-lg transition-colors duration-200 hover:text-gray-950 hover:bg-gray-100/70 cursor-pointer"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <motion.a
                href="/login"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-sm font-medium text-gray-700 hover:text-gray-950 transition-colors px-3 py-2 cursor-pointer"
              >
                Log in
              </motion.a>
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.55, type: "spring", stiffness: 200, damping: 15 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2.5 text-sm font-medium text-white bg-gray-900 rounded-xl hover:bg-gray-800 transition-colors cursor-pointer"
              >
                Get Started
              </motion.button>
            </div>

            {/* Mobile Hamburger */}
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex flex-col gap-[5px] p-2 cursor-pointer"
              aria-label="Toggle menu"
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className="block w-5 h-[2px] bg-gray-800 rounded-full origin-center"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.2 }}
                className="block w-5 h-[2px] bg-gray-800 rounded-full"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className="block w-5 h-[2px] bg-gray-800 rounded-full origin-center"
              />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={`fixed z-50 md:hidden bg-white/95 backdrop-blur-xl border border-gray-200/60 shadow-lg shadow-black/5 overflow-hidden ${
              detached
                ? "top-[5.5rem] left-4 right-4 rounded-2xl"
                : "top-[4rem] left-0 right-0 rounded-b-2xl"
            }`}
          >
            <div className="p-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-gray-700 rounded-xl hover:bg-gray-100/80 hover:text-gray-950 transition-colors cursor-pointer"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="h-px bg-gray-200/60 my-2" />
              <a
                href="/login"
                className="px-4 py-3 text-sm font-medium text-gray-700 rounded-xl hover:bg-gray-100/80 transition-colors cursor-pointer"
              >
                Log in
              </a>
              <button className="mt-1 w-full px-4 py-3 text-sm font-medium text-white bg-gray-900 rounded-xl hover:bg-gray-800 transition-colors cursor-pointer">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
