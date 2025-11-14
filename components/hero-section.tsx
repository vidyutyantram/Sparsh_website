"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Smartphone, Zap } from "lucide-react"
import { useState, useEffect } from "react"

export function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0)
  const images = [
    { src: "/images/brochure-front3.jpg", alt: "SPARSH Smart Switches - Front Brochure" },
    { src: "/images/brochure-back3.jpg", alt: "SPARSH Smart Switches - Product Details" },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [images.length])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50/30 to-teal-50/40"
    >
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <img
          src="/images/vidyut-yantram-logo.svg"
          alt="Vidyut Yantram Logo Watermark"
          className="w-96 h-96 object-contain"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start mb-6">
              <Zap className="h-8 w-8 text-blue-600 mr-2" />
              <span className="text-sm font-semibold text-blue-700 uppercase tracking-wide">
                Smart Living, At Your Fingertips
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance mb-6 text-slate-800">
              Make Your Home <span className="text-blue-600">SMART</span>
            </h1>

            <p className="text-xl text-slate-600 mb-8 text-pretty">
              Step into a home that's truly yours. Our SPARSH switches give you effortless control over lights, fans,
              and appliances from anywhere using your smartphone or tablet.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="text-lg px-8 bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 border-blue-300 text-blue-700 hover:bg-blue-50 bg-white/70 backdrop-blur-sm"
              >
                Learn More
              </Button>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center justify-center lg:justify-start text-slate-700">
                <Shield className="h-4 w-4 text-blue-500 mr-2" />
                <span>4 Years Warranty</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start text-slate-700">
                <Zap className="h-4 w-4 text-blue-500 mr-2" />
                <span>Easy Installation</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start text-slate-700">
                <Smartphone className="h-4 w-4 text-blue-500 mr-2" />
                <span>Smart Life Compatible</span>
              </div>
            </div>
          </div>


          <div className="relative">
            <div className="relative w-full max-w-2xl mx-auto">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl bg-white">
                {images.map((image, index) => (
                  <div
                    key={index}
                    className={`transition-transform duration-1000 ease-in-out ${index === currentImage
                        ? "translate-x-0"
                        : index < currentImage
                          ? "-translate-x-full"
                          : "translate-x-full"
                      }`}
                    style={{
                      position: index === 0 ? "relative" : "absolute",
                      top: index === 0 ? "auto" : "0",
                      left: index === 0 ? "auto" : "0",
                      width: "100%",
                      height: index === 0 ? "auto" : "100%",
                    }}
                  >
                    <img
                      src={image.src || "/placeholder.svg"}
                      alt={image.alt}
                      className="w-full h-auto object-contain"
                    />
                  </div>
                ))}
              </div>

              <div className="flex justify-center mt-4 space-x-2">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImage(index)}
                    className={`w-3 h-3 rounded-full transition-colors duration-300 ${index === currentImage ? "bg-blue-600" : "bg-blue-200"
                      }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="absolute inset-0 bg-gradient-to-r from-blue-100/20 to-teal-100/20 rounded-2xl blur-3xl transform scale-110 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
