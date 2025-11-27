"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"

// --- Color Palette Variables ---
// Primary Text: stone-900 / #1D2B3A
// Accent/Highlight: amber-600
// Background: neutral-50

export default function Header(): React.ReactElement {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Start animation after component mounts
    setIsVisible(true)
  }, [])

  return (
    // Updated background and border colors for professional look
    <header className="relative py-16 px-6 bg-neutral-50 border-b-4 border-amber-600 shadow-xl">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-8">
        {/* Logo/Image Section */}
        <div
          className={`transform transition-all duration-1000 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="w-40 h-40 rounded-full bg-white shadow-2xl flex items-center justify-center border-4 border-amber-600 overflow-hidden hover:shadow-2xl transition-all duration-300">
            {/* Assuming your Image path and component is correct */}
            <Image
              src="/gift-store-logo.png"
              alt="The Gift Store Logo"
              width={160}
              height={160}
              className="w-full h-full object-cover"
              priority
            />
          </div>
        </div>

        {/* Company name and description */}
        <div
          className={`transform transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-stone-900 tracking-tight">
            The Gift Store
          </h1>
          <p className="text-xl text-stone-700 font-semibold mt-3">
            Crafting memories you can hold.
          </p>
          <div className="h-1 w-24 bg-amber-600 mx-auto mt-4 rounded-full shadow-sm" />
        </div>

        
        
        {/* --- NEW: Call to Action Button --- */}
        <div
          className={`transform transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
          }`}
        >
          <Link
            href={"/catalogue"} // Anchor link to your Catalogue section
            className="inline-flex items-center justify-center px-10 py-3 text-lg font-bold
                       bg-amber-200 text-[#24241d] rounded-full shadow-lg shadow-amber-400/50
                       hover:bg-amber-300 hover:shadow-xl transition-all duration-300
                       transform hover:scale-105"
          >
          Explore All Products
          </Link>
        </div>
        {/* --- END NEW CTA --- */}

      </div>
    </header>
  )
}