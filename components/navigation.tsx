"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Link from "next/link"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-border z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <div className="flex-shrink-0">
            <Link href="/" onClick={closeMenu}>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-amber-900 tracking-wide cursor-pointer">
                Colletta
              </h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-6 lg:space-x-8">
              <Link
                href="/"
                className="text-gray-800 hover:text-amber-800 px-3 py-2 text-sm font-medium uppercase tracking-wide transition-colors"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-gray-800 hover:text-amber-800 px-3 py-2 text-sm font-medium uppercase tracking-wide transition-colors"
              >
                About
              </Link>
              <Link
                href="/menu"
                className="text-gray-800 hover:text-amber-800 px-3 py-2 text-sm font-medium uppercase tracking-wide transition-colors"
              >
                Menu
              </Link>
              <Link
                href="/locations"
                className="text-gray-800 hover:text-amber-800 px-3 py-2 text-sm font-medium uppercase tracking-wide transition-colors"
              >
                Locations
              </Link>
              <Link
                href="/contact"
                className="text-gray-800 hover:text-amber-800 px-3 py-2 text-sm font-medium uppercase tracking-wide transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/reservations" onClick={closeMenu}>
              <Button className="bg-amber-800 hover:bg-amber-900 text-white px-4 sm:px-6 py-2 text-xs sm:text-sm font-medium uppercase tracking-wide transition-all duration-300">
                Reservations
              </Button>
            </Link>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMenu}
              className="md:hidden text-gray-800 hover:text-amber-800 p-2"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white/95 backdrop-blur-sm">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="/"
                onClick={closeMenu}
                className="block px-3 py-2 text-base font-medium text-gray-800 hover:text-amber-800 hover:bg-gray-50 rounded-md transition-colors uppercase tracking-wide"
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={closeMenu}
                className="block px-3 py-2 text-base font-medium text-gray-800 hover:text-amber-800 hover:bg-gray-50 rounded-md transition-colors uppercase tracking-wide"
              >
                About
              </Link>
              <Link
                href="/menu"
                onClick={closeMenu}
                className="block px-3 py-2 text-base font-medium text-gray-800 hover:text-amber-800 hover:bg-gray-50 rounded-md transition-colors uppercase tracking-wide"
              >
                Menu
              </Link>
              <Link
                href="/locations"
                onClick={closeMenu}
                className="block px-3 py-2 text-base font-medium text-gray-800 hover:text-amber-800 hover:bg-gray-50 rounded-md transition-colors uppercase tracking-wide"
              >
                Locations
              </Link>
              <Link
                href="/contact"
                onClick={closeMenu}
                className="block px-3 py-2 text-base font-medium text-gray-800 hover:text-amber-800 hover:bg-gray-50 rounded-md transition-colors uppercase tracking-wide"
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
