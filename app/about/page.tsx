import { HeroCarousel } from "@/components/hero-carousel"
import { Navigation } from "@/components/navigation"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <HeroCarousel title="About" subtitle="" description="" />

      <div className="max-w-6xl mx-auto px-4 py-16 pt-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-serif text-amber-900 mb-6">Our Story</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Colletta, meaning "collection" in Italian, represents our gathering of authentic Italian traditions, fresh
              ingredients, and warm hospitality. Since our founding, we have been dedicated to bringing the true flavors
              of Italy to your table.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Our chefs craft each dish with passion, using time-honored recipes passed down through generations. From
              our scratch-made pasta to our wood-fired pizzas, every meal is prepared with the finest ingredients and
              authentic Italian techniques.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We believe that great food brings people together, and our family-style dining experience creates lasting
              memories around the table. Welcome to our collection of flavors, traditions, and hospitality.
            </p>
          </div>
          <div className="space-y-6">
            <img
              src="/italian-chef-making-fresh-pasta-kitchen.jpg"
              alt="Chef making fresh pasta"
              className="w-full h-64 object-cover rounded-lg shadow-lg"
            />
            <img
              src="/elegant-italian-restaurant-interior-warm-lighting-.jpg"
              alt="Restaurant interior"
              className="w-full h-64 object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
