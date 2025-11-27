"use client"

import Image from "next/image"
import type React from "react"
import { useState } from "react"
// Import the ProductModal component from its relative path
import { ProductModal } from "./ProductModal" // Assuming ProductModal is in a separate file

// Define the Seller's WhatsApp Number (with country code, no symbols)
const SELLER_WHATSAPP_NUMBER = "919022090922"

// --- 1. DATA STRUCTURES ---

interface CatalogueProduct {
    id: number
    name: string
    description: string
    basePrice: number // Now the single price
    src: string // Main image for the catalogue grid
    modalImages: string[] // Array of images for the modal gallery
}

// NOTE: Using the provided product data array for the example
const catalogueProducts: CatalogueProduct[] = [
    {
        id: 1,
        name: "Utility Pouch (Product 1)",
        description: "Makeup pouch, travel pouch, etc. Order now for Rs. 45!",
        basePrice: 45,
        src: "/products/product1.png",
        modalImages: [
            "/products/product1a.png",
            "/products/product1b.png",
            "/products/product1c.png",
        ],
    },
    {
        id: 2,
        name: "Utility Pouch (Product 2)",
        description: "Leather pouch, travel pouch, makeup pouch",
        basePrice: 899,
        src: "/products/product2.png",
        modalImages: [
            "/products/product2a.png",
            "/products/product2b.png",
            "/products/product2c.png",
        ],
    },
    {
        id: 3,
        name: "Customised Frames",
        description: "Customised frames for your loved ones",
        basePrice: 899,
        src: "/products/product3.png",
        modalImages: [
            "/products/product3a.png",
            "/products/product3b.png",
            "/products/product3c.png",
            "/products/product3d.png",
        ],
    },
    // ... (Rest of your catalogueProducts data)
    {
        id: 4,
        name: "Customised Pillows",
        description: "Customised pillows for your loved ones",
        basePrice: 899,
        src: "/products/product4.png",
        modalImages: [
            "/products/product4a.png",
            "/products/product4b.png",
        ],
    },
    {
        id: 5,
        name: "Ladies purse",
        description: "Stylish ladies purse for everyday use",
        basePrice: 899,
        src: "/products/product5.png",
        modalImages: [
            "/products/product5a.png",
            "/products/product5b.png",
            "/products/product5c.png",
        ],
    },
    {
        id: 6,
        name: "Ladies purse",
        description: "Stylish ladies purse for everyday use",
        basePrice: 899,
        src: "/products/product6.png",
        modalImages: [
            "/products/p6a.png",
            "/products/p6b.png",
            "/products/p6c.png",
            "/products/p6d.png",
            "/products/p6e.png",
        ],
    },
    {
        id: 7,
        name: "3 pc frames set",
        description: "3 pc frames for gifting in wedding, house warming, anniversaries, farewell, etc Used for Home decor",
        basePrice: 899,
        src: "/products/p7.png",
        modalImages: [
            "/products/p7a.png",
            "/products/p7b.png",
            "/products/p7c.png",
            "/products/p7d.png",
            "/products/p7e.png",
            "/products/p7f.png",
            "/products/p7g.png",
            "/products/p7h.png",
            "/products/p7i.png",
        ],
    },
    {
        id: 8,
        name: "Passport cover",
        description: "Croc pattern passport cover ",
        basePrice: 899,
        src: "/products/p8.png",
        modalImages: [
            "/products/p8a.png",
            "/products/p8b.png",
            "/products/p8c.png",
            "/products/p8d.png",
            "/products/p8e.png",
            "/products/p8f.png",
        ],
    }
    ,
    {
        id: 9,
        name: "Passport cover",
        description: "Croc pattern passport cover ",
        basePrice: 899,
        src: "/products/p9.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 10,
        name: "Ladies purse",
        description: "Stylish ladies purse for everyday use",
        basePrice: 899,
        src: "/products/p10.png",
        modalImages: [
        ],
    },
    {
        id: 11,
        name: "Ladies purse",
        description: "Stylish ladies purse for everyday use",
        basePrice: 899,
        src: "/products/p11.png",
        modalImages: [
        ],
    },
    {
        id: 12,
        name: "Ladies purse",
        description: "Stylish ladies purse for everyday use",
        basePrice: 899,
        src: "/products/p12.png",
        modalImages: [
        ],
    },
    {
        id: 13,
        name: "Ladies purse",
        description: "Stylish ladies purse for everyday use",
        basePrice: 899,
        src: "/products/p13.png",
        modalImages: [
            "/products/p13b.png",
        ],
    },
    {
        id: 14,
        name: "Ladies purse",
        description: "Stylish ladies purse for everyday use",
        basePrice: 899,
        src: "/products/p14.png",
        modalImages: [
        ],
    },
    {
        id: 15,
        name: "Ladies purse",
        description: "Stylish ladies purse for everyday use",
        basePrice: 899,
        src: "/products/p15.png",
        modalImages: [
        ],
    },
    {
        id: 16,
        name: "Ladies purse",
        description: "Stylish ladies purse for everyday use",
        basePrice: 899,
        src: "/products/p16.png",
        modalImages: [
        ],
    },
    {
        id: 17,
        name: "School bag",
        description: "Stylish school bag for everyday use",
        basePrice: 899,
        src: "/products/p17.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 18,
        name: "School bag",
        description: "Stylish school bag for everyday use",
        basePrice: 899,
        src: "/products/p18.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 19,
        name: "School bag",
        description: "Stylish school bag for everyday use",
        basePrice: 899,
        src: "/products/p19.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 20,
        name: "School bag",
        description: "Stylish school bag for everyday use",
        basePrice: 899,
        src: "/products/p20.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 21,
        name: "School bag",
        description: "Stylish school bag for everyday use",
        basePrice: 899,
        src: "/products/p21.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 22,
        name: "School bag",
        description: "Stylish school bag for everyday use",
        basePrice: 899,
        src: "/products/p22.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 23,
        name: "School bag",
        description: "Stylish school bag for everyday use",
        basePrice: 899,
        src: "/products/p23.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 24,
        name: "School bag",
        description: "Stylish school bag for everyday use",
        basePrice: 899,
        src: "/products/p24.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 25,
        name: "School bag",
        description: "Stylish school bag for everyday use",
        basePrice: 899,
        src: "/products/p25.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 26,
        name: "Custom made products",
        description: "Sublimation personalised items",
        basePrice: 899,
        src: "/products/p26.png",
        modalImages: [
            "/products/p26a.png",
        ],
    }
    ,
    {
        id: 262,
        name: "Custom made products",
        description: "Sublimation personalised items",
        basePrice: 899,
        src: "/products/p26.png",
        modalImages: [
            "/products/p26a.png",
        ],
    }
    ,
    {
        id: 27,
        name: "Custom made products",
        description: "Sublimation personalised items",
        basePrice: 899,
        src: "/products/p27.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 28,
        name: "Custom made products",
        description: "Sublimation personalised items",
        basePrice: 899,
        src: "/products/p28.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 29,
        name: "Custom made products",
        description: "Sublimation personalised items",
        basePrice: 899,
        src: "/products/p29.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 30,
        name: "Custom made products",
        description: "Sublimation personalised items",
        basePrice: 899,
        src: "/products/p30.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 31,
        name: "Customised leather products",
        description: "Full leather, making time 2-3 working days.",
        basePrice: 899,
        src: "/products/p31.png",
        modalImages: [
            "/products/p31a.png",
        ],
    }
    ,
    {
        id: 32,
        name: "Customised leather products",
        description: "Full leather, making time 2-3 working days.",
        basePrice: 899,
        src: "/products/p32.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 33,
        name: "Customised leather products",
        description: "Full leather, making time 2-3 working days.",
        basePrice: 899,
        src: "/products/p33.png",
        modalImages: [
            "/products/p33a.png",
        ],
    }
    ,
    {
        id: 34,
        name: "Customised leather products",
        description: "Full leather, making time 2-3 working days.",
        basePrice: 899,
        src: "/products/p34.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 35,
        name: "Customised leather products",
        description: "Full leather, making time 2-3 working days.",
        basePrice: 899,
        src: "/products/p35.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 36,
        name: "Customised leather products",
        description: "Full leather, making time 2-3 working days.",
        basePrice: 899,
        src: "/products/p36.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 37,
        name: "Customised leather products",
        description: "Full leather, making time 2-3 working days.",
        basePrice: 899,
        src: "/products/p37.png",
        modalImages: [
        ],
    }
    ,
    {
        id: 38,
        name: "Customised leather products",
        description: "Full leather, making time 2-3 working days.",
        basePrice: 899,
        src: "/products/p38.png",
        modalImages: [
        ],
    }
]



export default function Catalogue(): React.ReactElement {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedProduct, setSelectedProduct] = useState<CatalogueProduct | null>(null)

    const productsToDisplay = catalogueProducts

    // Function to open the modal
    const handleOrderClick = (product: CatalogueProduct): void => {
        setSelectedProduct(product)
        setIsModalOpen(true)
    }

    // ⭐ UPDATED WHATSAPP HANDLER
    const handleWhatsAppOrder = (
        product: CatalogueProduct,
        finalPrice: number,
        selectedImageUrl: string, 
        customizationText: string 
    ): void => {
        // Hide the modal immediately
        setIsModalOpen(false)

        // Conditional message part for customization
        const customizationMessage = customizationText 
            ? `\n*Customization Request:* ${customizationText}`
            : "\n*Customization Request:* None specified."
            
        const message = `
*--- NEW ORDER REQUEST ---*
Hello! I'd like to place an order for the following item:

*Product Name:* ${product.name}
*Price:* Rs.${finalPrice}

*Selected Variant Image URL:* ${window.location.origin}${selectedImageUrl} 
${customizationMessage}

Please confirm the order and shipping address. Thank you!
`
        // URL-encode the message
        const encodedMessage = encodeURIComponent(message)

        // Construct the final WhatsApp URL
        const whatsappUrl = `https://wa.me/${SELLER_WHATSAPP_NUMBER}?text=${encodedMessage}`

        window.open(whatsappUrl, "_blank")
    }

    return (
        <section className="py-16 md:py-24 px-4 sm:px-6 bg-neutral-50 min-h-screen">
            <div className="max-w-7xl mx-auto">
                
               
                <div className="text-center mb-16 md:mb-20 animate-in fade-in duration-700">
                    <p className="text-xl text-amber-600 font-semibold mb-2">
                        Gifts & Custom Goods
                    </p>
                    <h2 className="text-5xl md:text-6xl font-black text-stone-900 mb-4 tracking-tight leading-tight">
                        Our Artisan <span className="text-green-600">Collection</span>
                    </h2>
                    <p className="text-lg text-stone-600 max-w-3xl mx-auto">
                        Discover the perfect blend of utility and personal touch in our unique, handcrafted range.
                    </p>
                    {/* Modern Divider */}
                    <div className="flex justify-center mt-6">
                        <div className="w-12 h-1 bg-amber-500 rounded-full transform rotate-12 origin-left" />
                        <div className="w-12 h-1 bg-green-500 rounded-full transform -rotate-12 origin-right ml-2" />
                    </div>
                </div>

                {/* Product Grid */}
                {/* Increased gap and subtle animation delay for better loading feel */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-10">
                    {productsToDisplay.map((product, index) => (
                        <div
                            key={product.id}
                            // UI/UX Improvement: Use stronger shadow on hover and clearer card structure
                            className="bg-white rounded-xl shadow-xl transition-all duration-500 ease-out transform hover:scale-[1.03] hover:shadow-2xl hover:shadow-green-100 border border-stone-100 overflow-hidden cursor-pointer group"
                            style={{ animationDelay: `${50 * index}ms` }}
                            onClick={() => handleOrderClick(product)} // Make the whole card clickable for detail view
                        >
                            {/* Image Section - Increased aspect ratio for a more substantial look */}
                            <div className="h-56 relative overflow-hidden bg-stone-100">
                                <Image
                                    width={300}
                                    height={224} // Adjusted height for h-56
                                    src={product.src}
                                    alt={product.name}
                                    // UI/UX Improvement: Subtle zoom on hover
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                {/* Overlay/Gradient for better text readability if text were overlayed */}
                                <div className="absolute inset-0 bg-linear-to-t from-black/10 to-transparent pointer-events-none" />
                            </div>

                            {/* Content Area */}
                            <div className="p-5 space-y-3">
                                <div className="min-h-[70px]"> {/* Ensure consistent height for titles */}
                                    <h3 className="text-xl font-bold text-stone-900 mb-1 leading-snug truncate">
                                        {product.name}
                                    </h3>
                                    <p className="text-sm text-stone-500 line-clamp-2">
                                        {product.description}
                                    </p>
                                </div>

                                {/* Price and Action Row */}
                                <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                                    {/* Price - Emphasized */}
                                    <span className="text-3xl font-extrabold text-green-600">
                                        Rs.{product.basePrice}
                                    </span>

                                    {/* Button - Made slightly more engaging */}
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation() // Prevent the card click handler from firing too
                                            handleOrderClick(product)
                                        }}
                                        className="px-4 py-2 bg-amber-500 text-white rounded-xl text-base font-semibold transition-all duration-300 hover:bg-amber-600 hover:scale-[1.05] shadow-lg shadow-amber-200/50"
                                        title="View product details and order on WhatsApp"
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Conditionally Render Modal */}
            {isModalOpen && selectedProduct && (
                <ProductModal
                    product={selectedProduct}
                    onClose={() => setIsModalOpen(false)}
                    // ⭐ UPDATED: Pass the handler with the new signature
                    onOrder={handleWhatsAppOrder} 
                />
            )}
        </section>
    )
}