"use client"
import type React from "react"
import Catalogue from "@/components/catalogue"


export default function Page(): React.ReactElement {
    return (
        <main className="min-h-screen bg-white">
            <Catalogue />
        </main>
    )
}
