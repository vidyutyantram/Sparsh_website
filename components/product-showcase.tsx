"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

const products = [
  {
    name: "Premium Series",
    description: "Premium touch switches are made from premium material like acrylic and glass.",
    sizes: ["2M", "4M", "6M", "8M", "12M", "18M"],
    image: "/images/premium.png",
    features: ["Premium Materials", "Acrylic & Glass Plates", "LED Indicators for Icons"],
  },
  {
    name: "Edge Series",
    description:
      "Edge Touch Switches crafted from premium materials like acrylic and glass, featuring a sleek design with a Acrylic-finished border and an elegant Plate.",
    sizes: ["2M", "4M", "6M", "8M", "12M"],
    image: "/images/edge.png",
    features: ["Acrylic frame", "Acrylic & Glass Plates", "Sleek Design"],
  },
  {
    name: "Royal Edge Series",
    description:
      "Royal Edge Touch Switches are crafted from premium materials like acrylic and glass, featuring a sleek design with a Metallic-finished border with a elegant Plate and customizable RGB LED colors to match your preferred icon style.",
    sizes: ["2M", "4M", "6M", "8M", "12M"],
    image: "/royaledge.png",
    features: ["Metallic Frame", "RGB LED Colors for Icon", "Acrylic & Glass Plates", "Customizable Icons"],
  },
  {
    name: "Color Series",
    description:
      "Color becomes a game-changer in home automation with RGB LED lighting that lets you customize your touch switch icons. Adjust saturation and brightness to create the perfect shade for your space.",
    sizes: ["2M", "4M", "6M", "8M", "12M"],
    image: "/color.png",
    features: ["RGB LED Colors for Icon", "Customizable Colors", "Adjustable Brightness for Icons"],
  },
]

export function ProductShowcase() {
  const [backgroundColor, setBackgroundColor] = useState("#93e5f0")

  return (
    <section id="products" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Our Product Series</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Discover our comprehensive range of smart touch switches designed to meet every aesthetic and functional
            requirement of modern homes.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4">
            <label htmlFor="background-color" className="text-sm font-medium text-gray-700">
              Customize Product Background Color
            </label>
            <div className="flex items-center gap-4">
              <input
                id="background-color"
                type="color"
                value={backgroundColor}
                onChange={(e) => setBackgroundColor(e.target.value)}
                className="w-12 h-12 rounded-lg border-2 border-gray-300 cursor-pointer hover:border-gray-400 transition-colors"
              />
              <span className="text-sm text-gray-600 font-mono">{backgroundColor}</span>
              <button
                onClick={() => setBackgroundColor("#93e5f0")}
                className="px-3 py-1 text-xs bg-gray-200 hover:bg-gray-300 rounded-md transition-colors"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 overflow-hidden bg-gray-50 border-gray-200 hover:bg-gray-100"
            >
              <div className="relative aspect-video" style={{ backgroundColor }}>
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-contain p-10 md:p-20 lg:p-30 group-hover:scale-105 transition-transform duration-300 relative z-10"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-300 z-20"></div>
              </div>

              <CardHeader className="bg-gray-50">
                <CardTitle className="text-xl text-gray-800">{product.name}</CardTitle>
                <p className="text-gray-600">{product.description}</p>
              </CardHeader>

              <CardContent className="bg-white border-t border-gray-200">
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-gray-700">Available Sizes:</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <Badge key={size} variant="secondary" className="bg-gray-200 text-gray-700 hover:bg-gray-300">
                        {size}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold mb-2 text-gray-700">Key Features:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {product.features.map((feature, idx) => (
                      <li key={idx}>• {feature}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
