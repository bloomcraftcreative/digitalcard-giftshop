"use client"

import type React from "react"

export default function About(): React.ReactElement {
  const highlights = [
    { 
      icon: "🎁", 
      label: "Handcrafted With Love", 
      description: "Every item is thoughtfully designed and created by hand.",
      
    },
    {
      icon: "✨",
      label: "Fully Customizable",
      description: "Personalize gifts with names, photos, and unique themes.",
      
    },
    { 
      icon: "🚚", 
      label: "Reliable Shipping", 
      description: "Quick and secure delivery across all major locations.",
      
    },
  ]

  return (
    // Section: Clean background, removed heavy bottom border
    <section className="py-20 px-6 bg-stone-50">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Content */}
        <div className="mb-16 text-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
          
          <h2 className="text-4xl md:text-5xl font-extrabold text-stone-900 mb-4 tracking-tight">
            Our Promise to You
          </h2>

          <p className="max-w-2xl mx-auto text-lg text-stone-700 leading-relaxed font-light">
            Welcome to <b className="font-extrabold text-amber-600">The Gift Store</b>, where every creation tells a story. We specialize in handmade and personalized gifts that turn ordinary moments into <br/> <span> Cherished Memories</span>.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item, index) => (
            <div
              key={item.label}
              // Card Styling: Clean white background, soft shadow, subtle amber glow on hover
              className="group p-6 bg-white rounded-xl text-center shadow-lg transition-all duration-300 transform hover:scale-[1.03] animate-in fade-in slide-in-from-bottom-4 border border-stone-200 hover:border-amber-500"
              style={{ animationDelay: `${400 + index * 100}ms` }}
            >
              {/* Icon: Large, using the accent color for pop */}
              <div className="text-5xl mb-3 group-hover:scale-105 transition-transform duration-300 text-amber-600">
                {item.icon}
              </div>
              
              {/* Label */}
              <p className="font-bold text-lg text-stone-900 mb-1">
                {item.label}
              </p>
              
              {/* Description */}
              <p className="text-sm text-stone-500 font-medium">
                {item.description}
              </p>
              
            </div>
          ))}
        </div>
        
      </div>
    </section>
  )
}