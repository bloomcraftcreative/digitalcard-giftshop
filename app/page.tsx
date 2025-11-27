"use client"

import type React from "react"
import Header from "@/components/header"
import About from "@/components/about"
import Testimonials from "@/components/Testimonials"
import Catalogue from "@/components/catalogue"
import Gallery from "@/components/gallery"
import Actions from "@/components/actions"

export default function Page(): React.ReactElement {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <About />
      <Testimonials />
      <Gallery />
      <Actions /> 
    </main>
  )
}
