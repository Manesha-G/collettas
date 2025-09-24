"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const carouselImages = [
  {
    src: "/elegant-italian-restaurant-interior-warm-lighting-.jpg",
    alt: "Elegant restaurant interior with warm lighting",
  },
  {
    src: "/italian-chef-making-fresh-pasta-kitchen.jpg",
    alt: "Chef making fresh pasta in kitchen",
  },
  {
    src: "/elegant-restaurant-exterior-alpharetta-location.jpg",
    alt: "Restaurant exterior at Alpharetta location",
  },
]

interface HeroCarouselProps {
  title?: string
  subtitle?: string
  description?: string
  showButtons?: boolean
}

export default function HeroCarousel({
  title = "Welcome to Colletta",
  subtitle,
  description,
  showButtons = true,
}: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isPlaying])

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? carouselImages.length - 1 : prevIndex - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselImages.length)
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Images */}
      {carouselImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${image.src}')` }}
          >
            <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"></div>
          </div>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center text-white max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif font-bold mb-6 sm:mb-8 text-balance leading-tight text-white drop-shadow-2xl">
            {title.includes("Colletta") ? (
              <>
                {title.split("Colletta")[0]}
                <span className="text-white italic">Colletta</span>
                {title.split("Colletta")[1]}
              </>
            ) : (
              title
            )}
          </h1>
          {subtitle && (
            <p className="text-lg sm:text-xl md:text-2xl mb-3 sm:mb-4 text-pretty leading-relaxed font-light px-2 text-white drop-shadow-lg">
              {subtitle}
            </p>
          )}
          {description && (
            <p className="text-base sm:text-lg md:text-xl mb-8 sm:mb-12 text-pretty leading-relaxed font-light max-w-4xl mx-auto px-2 text-white drop-shadow-lg">
              {description}
            </p>
          )}
          {showButtons && (
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4">
              <Link href="/menu">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-black hover:bg-gray-800 text-white px-8 sm:px-10 py-3 sm:py-4 text-sm sm:text-base font-medium uppercase tracking-wide transition-all duration-300 transform hover:scale-105 border-2 border-white/20"
                >
                  View Menus
                </Button>
              </Link>
              <Link href="/reservations">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-black px-8 sm:px-10 py-3 sm:py-4 text-sm sm:text-base font-medium uppercase tracking-wide bg-transparent transition-all duration-300 transform hover:scale-105"
                >
                  Make Reservation
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex items-center gap-2 sm:gap-4 bg-black/30 backdrop-blur-sm rounded-full px-4 sm:px-6 py-2 sm:py-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={goToPrevious}
            className="text-white hover:text-white hover:bg-white/20 p-1.5 sm:p-2"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={togglePlayPause}
            className="text-white hover:text-white hover:bg-white/20 p-1.5 sm:p-2"
          >
            {isPlaying ? <Pause className="w-4 h-4 sm:w-5 sm:h-5" /> : <Play className="w-4 h-4 sm:w-5 sm:h-5" />}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={goToNext}
            className="text-white hover:text-white hover:bg-white/20 p-1.5 sm:p-2"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </Button>
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="absolute bottom-20 sm:bottom-24 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex gap-1.5 sm:gap-2">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export { HeroCarousel }
