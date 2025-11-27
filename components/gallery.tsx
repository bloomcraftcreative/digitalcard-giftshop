"use client"

import Link from "next/link"
import type React from "react"

export default function Gallery(): React.ReactElement {
  const images = [
    {
      id: 1,
      alt: "Curated Gift Packaging Showcase",
      query: "/shop1.jpg", 
    },
    { id: 2, alt: "Handmade Workshop and Materials", query: "/shop2.jpg" },
  ]
  
  // The third item is now explicitly a CTA tile
  const ctaTile = { 
    alt: "Explore Our Full Range of Gift Collections", 
    link: "#catalogue" 
  }

  return (
    // Updated background and padding for consistency
    <section className="py-20 px-6 bg-neutral-50" id="gallery"> 
      <div className="max-w-7xl mx-auto">
        {/* Section Header: Consistent style */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-stone-900 mb-12 text-center tracking-tight">
          Behind the Craft
        </h2>
        
        {/* Grid: Using a 2-column or 3-column layout based on screen size */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-1000">
          
          {/* Mapping the first two image tiles */}
          {images.map((image, index) => (
            <div
              key={image.id}
              className="group relative h-64 sm:h-80 rounded-xl overflow-hidden shadow-xl transition-all duration-500 transform hover:scale-[1.03] cursor-pointer border border-stone-200"
              style={{ animationDelay: `${50 * index}ms` }}
            >
              <img
                // Using a generic placeholder URL structure as the original image paths are relative
                src={`${image.query}?height=320&width=400&query=${image.alt.replace(/\s/g, '-')}`}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {/* Overlay: Cleaner, softer overlay effect */}
              <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <p className="text-white text-lg font-semibold tracking-wide border-b border-amber-500 pb-1">
                  {image.alt}
                </p>
              </div>
            </div>
          ))}

          {/* Dedicated Call-to-Action (CTA) Tile */}
          <Link
            href={'/catalogue'}
            className="h-64 sm:h-80 rounded-xl flex flex-col items-center justify-center 
                       bg-amber-600 text-white p-6 shadow-xl 
                       hover:bg-amber-700 hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.03]"
            style={{ animationDelay: `100ms` }}
          >
            <div className="text-center space-y-4">
                {/* Large, inviting icon */}
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>

                <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                    View All Collections
                </h3>
                
                <p className="text-sm font-medium opacity-80">
                    {ctaTile.alt}
                </p>
                
                {/* Subtle arrow for direction */}
                <span className="inline-block mt-4 text-sm font-bold border-b-2 border-white pb-0.5">
                    Browse Now &rarr;
                </span>
            </div>
          </Link>
          
        </div>
      </div>
    </section>
  )
}