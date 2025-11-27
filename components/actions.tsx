"use client"

import type React from "react"
// Importing necessary React Icons
import { FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt, FaInstagram, FaEnvelope } from "react-icons/fa";

interface ActionButton {
  id: number
  label: string
  icon: React.ReactNode // This now holds the React Icon component
  href?: string
}

export default function Actions(): React.ReactElement {
  
  // --- Main Action Buttons ---
  const actions: ActionButton[] = [
    {
      id: 1,
      label: "WhatsApp Order",
      icon: <FaWhatsapp className="w-5 h-5" />, // Replaced SVG with FaWhatsapp
      href: "https://wa.me/9022090922",
    },
    {
      id: 2,
      label: "Call Store", // Generic label updated for Gift Store
      icon: <FaPhoneAlt className="w-5 h-5" />, // Replaced SVG with FaPhoneAlt
      href: "tel:+9022090922",
    },
    {
      id: 3,
      label: "Find Us on Maps",
      icon: <FaMapMarkerAlt className="w-5 h-5" />, // Replaced SVG with FaMapMarkerAlt
      href: "maps.app.goo.gl/dvRTEc8GqJJ5RJEH7",
    },
    {
      id: 4,
      label: "Follow Instagram",
      icon: <FaInstagram className="w-5 h-5" />, // Replaced SVG with FaInstagram
      href: "https://www.instagram.com/the_gift_store3/",
    },
  ]

  // --- Smaller Social Icons ---
  const socialIcons = [
    // Note: I'm keeping the FaWhatsapp from the original socialIcons, 
    // but replacing the others with React Icons for consistency.
    { id: 1, icon: <FaWhatsapp className="w-6 h-6" />, href: "https://wa.me/9022090922" },
    { id: 2, icon: <FaInstagram className="w-6 h-6" />, href: "https://www.instagram.com/the_gift_store3/" }, // Replaced SVG with FaInstagram
    { id: 3, icon: <FaEnvelope className="w-6 h-6" />, href: "mailto:thegiftstore3@gmail.com"}, // Replaced SVG with FaEnvelope
  ]


  return (
    // Section Styling: Using neutral background and full height for focus
    <section className="h-auto py-20 px-6 bg-neutral-50 flex flex-col items-center justify-center min-h-[70vh]">
      <div className="max-w-xs sm:max-w-sm w-full mx-auto text-center">
        
        {/* Title: Consistent Stone/Amber style */}
        <h2 className="text-4xl font-extrabold text-stone-900 mb-12 tracking-tight">
          Get in Touch
        </h2>

        {/* Buttons container */}
        <div className="flex flex-col space-y-4">
          {actions.map((action, index) => (
            <a
              key={action.id}
              href={action.href}
              target={action.href?.startsWith("http") ? "_blank" : undefined}
              rel={action.href?.startsWith("http") ? "noopener noreferrer" : undefined}
              
              // Styling with the Amber accent color
              className="flex items-center justify-center gap-3 px-6 py-3 bg-amber-600 text-white
                          rounded-full shadow-lg hover:shadow-xl hover:bg-amber-700
                          transition-all duration-200 ease-in-out font-bold text-lg transform hover:scale-[1.02]"
              style={{ animationDelay: `${100 + index * 100}ms` }}
            >
              {action.icon}
              <span className="text-base">{action.label}</span>
            </a>
          ))}
        </div>

        {/* Separator line */}
        <div className="w-24 h-0.5 bg-stone-200 mx-auto my-12" />

        {/* Smaller social icons at the bottom */}
        <div className="flex justify-center space-x-6 mb-16">
          {socialIcons.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              
              // Styling: Soft neutral background, Amber accent icon color
              className="w-12 h-12 flex items-center justify-center rounded-full bg-stone-100 text-amber-600
                          shadow-inner hover:shadow-md hover:bg-stone-200 transition-all duration-200"
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Footer text (Simplified and aligned with Stone/Amber palette) */}
        <footer className="w-full text-center py-4 bg-stone-100 border-t border-stone-200">
          <div className="max-w-3xl mx-auto space-y-1 text-stone-600">
            <p className="text-xs font-medium">© 2025 The Gift Store. All rights reserved.</p>
            <p className="text-xs opacity-70">Crafting memories with love and style.</p>
          </div>
        </footer>
      </div>
    </section>
  )
}