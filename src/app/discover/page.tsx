"use client"

import { CinematicHero } from "@/components/ui/cinematic-landing-hero"

export default function DiscoverPage() {
  return (
    <div className="overflow-x-hidden w-full min-h-screen">
      <CinematicHero
        brandName="Verifiko"
        tagline1="Discover businesses,"
        tagline2="fund the future."
        cardHeading="Investing, simplified."
        cardDescription={
          <>
            <span className="text-white font-semibold">Verifiko</span> connects investors with
            verified Australian businesses through short-form video pitches, community validation,
            and a seamless equity distribution toolkit.
          </>
        }
        metricValue={2400}
        metricLabel="Businesses"
        ctaHeading="Start discovering."
        ctaDescription="Join thousands of Australian businesses and investors building the future together on Verifiko."
      />
    </div>
  )
}
