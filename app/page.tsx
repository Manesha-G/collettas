import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Clock, Star, Menu } from "lucide-react"
import Link from "next/link"
import HeroCarousel from "@/components/hero-carousel"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-border z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="flex-shrink-0">
              <Link href="/">
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-amber-900 tracking-wide cursor-pointer">
                  Colletta
                </h1>
              </Link>
            </div>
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
            <div className="flex items-center gap-2 sm:gap-4">
              <Link href="/reservations">
                <Button className="bg-amber-800 hover:bg-amber-900 text-white px-4 sm:px-6 py-2 text-xs sm:text-sm font-medium uppercase tracking-wide transition-all duration-300">
                  Reservations
                </Button>
              </Link>
              <Button variant="ghost" size="sm" className="md:hidden text-gray-800 hover:text-amber-800 p-2">
                <Menu className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home">
        <HeroCarousel title="Welcome to Colletta" subtitle="" description="" />
      </section>

      {/* About Section */}
      <section id="about" className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-slide-in order-2 lg:order-1">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6 lg:mb-8 leading-tight">
                Our Story
              </h2>
              <p className="text-base sm:text-lg text-gray-700 mb-4 sm:mb-6 leading-relaxed">
                Colletta celebrates the best of Italian American dishes with welcoming hospitality and service. Our
                seasonal menu features scratch-made pasta made in-house daily, artisanal cheeses, antipastis, wood-fired
                pizzas and more.
              </p>
              <p className="text-base sm:text-lg text-gray-700 mb-6 sm:mb-8 leading-relaxed">
                Staying true to Italian dining traditions, Colletta offers a "For the Table" dining option curated for a
                family-style experience, available nightly alongside our full à la carte menu.
              </p>
              <Link href="/about">
                <Button className="w-full sm:w-auto bg-amber-800 hover:bg-amber-900 text-white px-6 sm:px-8 py-3 text-sm sm:text-base font-medium uppercase tracking-wide transition-all duration-300">
                  Learn More About Us
                </Button>
              </Link>
            </div>
            <div className="relative order-1 lg:order-2">
              <img
                src="/italian-chef-making-fresh-pasta-kitchen.jpg"
                alt="Chef making fresh pasta"
                className="rounded-lg shadow-2xl w-full h-auto transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Highlights */}
      <section id="menu" className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
              Featured Dishes
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto text-pretty leading-relaxed">
              Discover our signature dishes crafted with the finest ingredients and traditional Italian techniques
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {[
              {
                name: "Handmade Pappardelle",
                description: "Fresh pasta with slow-braised short rib ragu, parmesan, and fresh herbs",
                price: "$28",
                image: "/pappardelle-pasta.jpg",
              },
              {
                name: "Wood-Fired Margherita",
                description: "San Marzano tomatoes, fresh mozzarella, basil, extra virgin olive oil",
                price: "$18",
                image: "/margherita-pizza.jpg",
              },
              {
                name: "Osso Buco Milanese",
                description: "Braised veal shank with saffron risotto and gremolata",
                price: "$42",
                image: "/osso-buco.jpg",
              },
              {
                name: "Burrata Caprese",
                description: "Creamy burrata with heirloom tomatoes, basil, and aged balsamic",
                price: "$16",
                image: "/burrata-caprese.jpg",
              },
              {
                name: "Seafood Risotto",
                description: "Arborio rice with fresh seafood, white wine, and saffron",
                price: "$32",
                image: "/seafood-risotto.jpg",
              },
              {
                name: "Tiramisu",
                description: "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone",
                price: "$12",
                image: "/tiramisu.jpg",
              },
            ].map((dish, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img
                    src={dish.image || "/placeholder.svg"}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6 sm:p-8">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg sm:text-xl font-serif font-semibold text-gray-900">{dish.name}</h3>
                    <span className="text-lg sm:text-xl font-bold text-amber-800">{dish.price}</span>
                  </div>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{dish.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12 sm:mt-16">
            <Link href="/menu">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-amber-800 hover:bg-amber-900 text-white px-8 sm:px-10 py-3 sm:py-4 text-sm sm:text-base font-medium uppercase tracking-wide transition-all duration-300"
              >
                View Full Menu
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Private Dining Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
            Host A Party
          </h2>
          <p className="text-lg sm:text-xl text-gray-700 mb-8 sm:mb-12 max-w-4xl mx-auto leading-relaxed">
            We recommend celebrating all moments, big or small, or turning a business dinner into a festive feast. At
            Colletta, you don't need an excuse to gather.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center max-w-2xl mx-auto">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-amber-800 hover:bg-amber-900 text-white px-6 sm:px-10 py-3 sm:py-4 text-sm sm:text-base font-medium uppercase tracking-wide transition-all duration-300"
            >
              Atlanta Private Dining
            </Button>
            <Button
              size="lg"
              className="w-full sm:w-auto bg-amber-800 hover:bg-amber-900 text-white px-6 sm:px-10 py-3 sm:py-4 text-sm sm:text-base font-medium uppercase tracking-wide transition-all duration-300"
            >
              Cary Private Dining
            </Button>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section id="locations" className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
              Our Locations
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto text-pretty leading-relaxed">
              Visit us at one of our beautiful locations for an unforgettable dining experience
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
            {[
              {
                name: "Atlanta - Avalon",
                address: "5600 Windward Pkwy, Alpharetta, GA 30005",
                phone: "(770) 817-8255",
                hours: "Mon-Thu: 5-10pm, Fri-Sat: 5-11pm, Sun: 5-9pm",
                image: "/elegant-restaurant-exterior-alpharetta-location.jpg",
              },
              {
                name: "Cary",
                address: "1540 NW Maynard Rd, Cary, NC 27513",
                phone: "(919) 467-8255",
                hours: "Mon-Thu: 5-10pm, Fri-Sat: 5-11pm, Sun: 5-9pm",
                image: "/modern-restaurant-exterior-cary-location.jpg",
              },
            ].map((location, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-2xl transition-all duration-500">
                <div className="aspect-[5/3] relative">
                  <img
                    src={location.image || "/placeholder.svg"}
                    alt={`${location.name} location`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 sm:p-8">
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 mb-4 sm:mb-6">
                    {location.name}
                  </h3>
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <MapPin className="w-5 h-5 text-amber-800 mt-1 flex-shrink-0" />
                      <span className="text-sm sm:text-base text-gray-700">{location.address}</span>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-4">
                      <Phone className="w-5 h-5 text-amber-800 flex-shrink-0" />
                      <span className="text-sm sm:text-base text-gray-700">{location.phone}</span>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4">
                      <Clock className="w-5 h-5 text-amber-800 mt-1 flex-shrink-0" />
                      <span className="text-sm sm:text-base text-gray-700">{location.hours}</span>
                    </div>
                  </div>
                  <Link href="/reservations">
                    <Button className="w-full mt-6 sm:mt-8 bg-amber-800 hover:bg-amber-900 text-white py-3 text-sm sm:text-base font-medium uppercase tracking-wide transition-all duration-300">
                      Make Reservation
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
              What Our Guests Say
            </h2>
            <div className="flex justify-center items-center gap-2 mb-4 sm:mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 sm:w-8 sm:h-8 fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-3 text-lg sm:text-xl font-semibold text-gray-700">4.8/5 Rating</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {[
              {
                name: "Sarah Johnson",
                review:
                  "Absolutely incredible experience! The pasta was perfectly al dente and the service was impeccable. The family-style dining made it feel like home.",
                rating: 5,
              },
              {
                name: "Michael Chen",
                review:
                  "The wood-fired pizza here is the best I've had outside of Italy. The atmosphere is warm and inviting - perfect for any occasion.",
                rating: 5,
              },
              {
                name: "Emily Rodriguez",
                review:
                  "Colletta truly captures the essence of Italian dining. Every dish was bursting with authentic flavors and made with obvious care.",
                rating: 5,
              },
            ].map((review, index) => (
              <Card key={index} className="p-6 sm:p-8 hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-0">
                  <div className="flex gap-1 mb-4 sm:mb-6">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 sm:mb-6 leading-relaxed text-base sm:text-lg italic">
                    "{review.review}"
                  </p>
                  <p className="font-semibold text-gray-900 text-base sm:text-lg">— {review.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact/Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
            <div className="sm:col-span-2">
              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-amber-300 mb-4 sm:mb-6">Colletta</h3>
              <p className="text-gray-300 mb-6 sm:mb-8 leading-relaxed text-base sm:text-lg">
                Authentic Italian cuisine crafted with passion and served with warmth. Experience the true taste of
                Italy with us.
              </p>
              <div className="flex flex-wrap gap-4 sm:gap-6">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent transition-all duration-300"
                >
                  Facebook
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent transition-all duration-300"
                >
                  Instagram
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent transition-all duration-300"
                >
                  Twitter
                </Button>
              </div>
            </div>

            <div>
              <h4 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 uppercase tracking-wide">Quick Links</h4>
              <ul className="space-y-2 sm:space-y-3">
                <li>
                  <Link
                    href="/menu"
                    className="text-gray-300 hover:text-amber-300 transition-colors text-sm sm:text-base"
                  >
                    Menu
                  </Link>
                </li>
                <li>
                  <Link
                    href="/locations"
                    className="text-gray-300 hover:text-amber-300 transition-colors text-sm sm:text-base"
                  >
                    Locations
                  </Link>
                </li>
                <li>
                  <Link
                    href="/reservations"
                    className="text-gray-300 hover:text-amber-300 transition-colors text-sm sm:text-base"
                  >
                    Reservations
                  </Link>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-amber-300 transition-colors text-sm sm:text-base">
                    Private Dining
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-amber-300 transition-colors text-sm sm:text-base">
                    Gift Cards
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 uppercase tracking-wide">Contact Info</h4>
              <div className="space-y-2 sm:space-y-3 text-gray-300 text-sm sm:text-base">
                <p>Atlanta: (770) 817-8255</p>
                <p>Cary: (919) 467-8255</p>
                <p>info@collettarestaurant.com</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 sm:mt-16 pt-6 sm:pt-8 text-center text-gray-400 text-sm sm:text-base">
            <p>&copy; 2025 Colletta Restaurant. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
