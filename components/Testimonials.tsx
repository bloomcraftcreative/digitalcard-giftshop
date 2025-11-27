"use client"

import { cubicBezier, motion } from "framer-motion"
import { useState, useEffect, useRef } from "react"

export default function Testimonials(): React.ReactElement {
  const testimonials = [
    {
      name: "Ananya",
      text: "She cried happy tears. The details, the textures — perfection!",
      role: "Customer",
      // Using Tailwind colors to map to original intentions
      color: "from-amber-600",
    },
    {
      name: "Rohan",
      text: "Felt like opening a box of memories. So warm and personal!",
      role: "Customer",
      color: "from-yellow-500",
    },
    {
      name: "Mira",
      text: "The scrapbook looked straight out of a dream.",
      role: "Customer",
      color: "from-orange-400",
    },
    {
      name: "Kabir",
      text: "Every corner had love. Worth every smile!",
      role: "Customer",
      color: "from-red-500",
    },
    // Duplicate the list items to ensure a seamless "infinite" loop effect without gaps
    ...[
      { name: "Ananya", text: "She cried happy tears. The details, the textures — perfection!", role: "Customer", color: "from-amber-600" },
      { name: "Rohan", text: "Felt like opening a box of memories. So warm and personal!", role: "Customer", color: "from-yellow-500" },
      { name: "Mira", text: "The scrapbook looked straight out of a dream.", role: "Customer", color: "from-orange-400" },
      { name: "Kabir", text: "Every corner had love. Worth every smile!", role: "Customer", color: "from-red-500" },
    ],
  ]

  const totalOriginal = 4 // Original number of unique testimonials
  const totalTestimonials = testimonials.length // Total testimonials (8 for looping)

  const [offsetX, setOffsetX] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  // 1. Automatic Looping Scroll Effect
  useEffect(() => {
    // Scroll distance needed to move one set of original items (e.g., 4 cards)
    const cardWidth = 320; // Estimated card width + gap (tailwind 'w-80' + 'gap-6')
    const scrollDistance = cardWidth * totalOriginal;
    const duration = 20000; // Time for one full cycle (in ms)

    let animationFrame: number;
    let startTime: number;

    const animateScroll = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = (elapsed % duration) / duration;

      // Calculate the target X position, looping back after one full cycle
      const targetX = -scrollDistance * progress;
      setOffsetX(targetX);

      // Reset the animation without visual jump when the end is reached
      if (progress >= 1) {
        startTime = timestamp; // Reset start time for the next loop
      }

      animationFrame = requestAnimationFrame(animateScroll);
    };

    animationFrame = requestAnimationFrame(animateScroll);
    return () => cancelAnimationFrame(animationFrame);
  }, [totalOriginal, totalTestimonials]);


  // Framer Motion Variants
  const containerVariants = {
    visible: {
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: cubicBezier(0.34, 1.56, 0.64, 1) },
    },
  }

  return (
    // Updated Section: Wider padding, consistent background
    <section className="py-20 px-0 sm:px-6 bg-neutral-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 px-6"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold text-amber-600 uppercase tracking-widest mb-2">Customer Love</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight">
            Real Stories, Real Smiles.
          </h2>
        </motion.div>

        {/* Testimonials Slider Container (Scrollable) */}
        <motion.div
          ref={containerRef}
          className="w-full overflow-x-hidden cursor-grab active:cursor-grabbing"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Inner Content Track: Uses Framer Motion's motion.div for animation */}
          <motion.div
            className="flex space-x-6 pb-4 pt-2"
            style={{ x: offsetX }} // Apply the calculated continuous scroll offset
            animate={{ x: offsetX }}
            transition={{ ease: "linear", duration: 1/60, repeat: 0 }} // Smooth, fast transition for RAF
          >
            {testimonials.map((testimonial, idx) => (
              <motion.div 
                key={idx} 
                variants={itemVariants} 
                whileHover={{ y: -8 }} 
                className="shrink-0 w-72 h-full" // Fixed width for scroll
              >
                <div className="bg-white border border-stone-200 rounded-2xl p-6 h-[270px] shadow-lg transition-all duration-300 group hover:border-amber-400 hover:shadow-2xl">
                  
                  {/* Quote Icon */}
                  <motion.div
                    className={`inline-block mb-4 text-4xl font-serif font-black text-amber-600`}
                  >
                    “
                  </motion.div> 

                  {/* Name & Text */}
                  <p className="text-stone-700 font-medium text-base leading-relaxed mb-6 italic">
                    {testimonial.text}
                  </p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                    <div>
                        <h3 className="text-lg font-bold text-stone-900">{testimonial.name}</h3>
                        <p className="text-xs font-medium text-amber-600">{testimonial.role}</p>
                    </div>

                    {/* Decorative Stars */}
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-amber-500 text-base">★</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Optional: Add indicators or CTA below the slider if needed */}
      </div>
    </section>
  )
}