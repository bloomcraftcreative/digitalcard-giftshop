"use client"

import Image from "next/image"
import type React from "react"
import { useState } from "react"



interface CatalogueProduct {
    id: number
    name: string
    description: string
    basePrice: number // Now the final price
    src: string // Main image for the catalogue grid
    modalImages: string[] // Array of images for the modal gallery
}

interface ProductModalProps {
    product: CatalogueProduct
    onClose: () => void
    // UPDATED: Now accepts the selected image URL and customization text
    onOrder: (
        product: CatalogueProduct, 
        finalPrice: number, 
        selectedImageUrl: string, 
        customizationText: string
    ) => void
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onOrder }) => {
    
    // Combine main image and modal images for the gallery
    const allImages = [product.src, ...product.modalImages]
    const [currentImageIndex, setCurrentImageIndex] = useState(0)
    // NEW STATE: To capture user customization request
    const [customizationText, setCustomizationText] = useState('')

    // The final price is simply the base price
    const finalPrice = product.basePrice 
    
    // Get the currently selected image URL
    const selectedImageUrl = allImages[currentImageIndex]

    const nextImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % allImages.length)
    }

    const prevImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex - 1 + allImages.length) % allImages.length)
    }

    // NEW HANDLER: Calls the parent's onOrder with all necessary data
    const handleOrder = () => {
        onOrder(product, finalPrice, selectedImageUrl, customizationText)
    }

    return (
        // Backdrop
        <div
            className="fixed inset-0 z-50 bg-stone-900/70 flex justify-center items-end sm:items-center p-0 sm:p-4"
            onClick={onClose}
        >
            {/* Modal Content - Mobile optimized: slides up from bottom */}
            <div
                className="bg-white rounded-t-xl sm:rounded-xl shadow-2xl w-full max-w-lg max-h-[95vh] overflow-y-auto transform transition-all duration-300 ease-out animate-in slide-in-from-bottom-full sm:slide-in-from-bottom-4"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
            >
                <div className="p-4 sm:p-6">
                    {/* Header */}
                    <div className="flex justify-between items-start border-b pb-3 mb-4 sticky top-0 bg-white z-10">
                        <h3 className="text-2xl font-bold text-stone-800">{product.name} Details</h3>
                        <button
                            onClick={onClose}
                            className="text-stone-400 hover:text-stone-600 transition-colors text-3xl leading-none"
                            aria-label="Close"
                        >
                            &times;
                        </button>
                    </div>

                    {/* Image Gallery/Slider Section */}
                    <div className="mb-6">
                        {/* Main Image View with Navigation */}
                        <div className="relative w-full h-64 sm:h-80 bg-stone-100 rounded-lg overflow-hidden mb-3 border border-stone-200">
                            {/* Image Container for smooth transition (optional: can add slide animation here) */}
                            <div className="w-full h-full">
                                <Image
                                    width={500}
                                    height={320}
                                    // Uses the selected image URL
                                    src={selectedImageUrl}
                                    alt={`${product.name} - View ${currentImageIndex + 1}`}
                                    className="w-full h-full object-contain transition-opacity duration-300"
                                    priority={true}
                                />
                            </div>

                            {/* Navigation Buttons */}
                            {allImages.length > 1 && (
                                <>
                                    <button
                                        onClick={prevImage}
                                        className="absolute top-1/2 left-3 transform -translate-y-1/2 bg-stone-900/50 hover:bg-stone-900/80 text-white p-2 rounded-full transition-opacity duration-300 opacity-80 sm:opacity-0 sm:hover:opacity-100 z-20"
                                        aria-label="Previous image"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                                    </button>
                                    <button
                                        onClick={nextImage}
                                        className="absolute top-1/2 right-3 transform -translate-y-1/2 bg-stone-900/50 hover:bg-stone-900/80 text-white p-2 rounded-full transition-opacity duration-300 opacity-80 sm:opacity-0 sm:hover:opacity-100 z-20"
                                        aria-label="Next image"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                                    </button>
                                </>
                            )}

                            {/* Visual Indicators (Dots) */}
                            {allImages.length > 1 && (
                                <div className="absolute bottom-3 left-0 right-0 flex justify-center space-x-2 z-10">
                                    {allImages.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setCurrentImageIndex(index)}
                                            className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
                                                currentImageIndex === index ? 'bg-amber-500 scale-125' : 'bg-white/60 hover:bg-white/90'
                                            }`}
                                            aria-label={`Go to slide ${index + 1}`}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Thumbnails */}
                        {allImages.length > 1 && (
                            <div className="flex justify-start gap-2 overflow-x-auto p-1 scrollbar-thin scrollbar-thumb-stone-300 scrollbar-track-stone-100">
                                {allImages.map((imageSrc, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentImageIndex(index)}
                                        className={`w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-md overflow-hidden border-2 transition-all duration-200 ${
                                            currentImageIndex === index ? 'border-amber-600 shadow-lg' : 'border-stone-200 opacity-70 hover:opacity-100'
                                        }`}
                                    >
                                        <Image
                                            width={80}
                                            height={80}
                                            src={imageSrc}
                                            alt={`Thumbnail ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                    
                    {/* Product Description */}
                    <div className="mb-6">
                        <h4 className="text-lg font-semibold text-stone-800 mb-2">Description:</h4>
                        <p className="text-stone-600 border-b pb-4">{product.description}</p>
                    </div>

                    {/* NEW: Customization Input */}
                    <div className="mb-6">
                        <label htmlFor="customization" className="block text-lg font-semibold text-stone-800 mb-2">
                            Need Customization? (Optional) 📝
                        </label>
                        <textarea
                            id="customization"
                            value={customizationText}
                            onChange={(e) => setCustomizationText(e.target.value)}
                            rows={3}
                            placeholder="e.g., I want this product in blue color, or I need the name 'Sneha' engraved."
                            className="w-full p-3 border border-stone-300 rounded-lg focus:ring-green-500 focus:border-green-500 transition-all duration-150 resize-none text-stone-700"
                        />
                        <p className="text-sm text-stone-500 mt-1">
                            Your customization request will be sent to the seller via WhatsApp.
                        </p>
                    </div>

                    {/* Final Order Button - Sticky bottom for mobile UX */}
                    <div className="border-t pt-4 flex justify-between items-center sticky bottom-0 bg-white z-10">
                        <span className="text-2xl font-extrabold text-stone-900">
                            Price: <span className="text-green-600">Rs.{finalPrice}</span>
                        </span>
                        <button
                            type="button"
                            onClick={handleOrder} // Use the new combined handler
                            className="px-6 py-3 bg-green-500 text-white rounded-xl text-lg font-semibold transition-all duration-200 hover:bg-green-600 flex items-center gap-2 shadow-lg shadow-green-300/50"
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-9.746 9.798c0 5.432 4.436 9.846 9.846 9.846 5.41 0 9.846-4.414 9.846-9.846 0-5.41-4.414-9.846-9.942-9.798" />
                            </svg>
                            Order via WhatsApp
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}