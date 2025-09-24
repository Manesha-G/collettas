import { HeroCarousel } from "@/components/hero-carousel"
import { Navigation } from "@/components/navigation"

export default function LocationsPage() {
  const locations = [
    {
      name: "Alpharetta",
      address: "5355 Windward Pkwy, Alpharetta, GA 30004",
      phone: "(770) 817-0775",
      hours: {
        "Monday - Thursday": "11:00 AM - 10:00 PM",
        "Friday - Saturday": "11:00 AM - 11:00 PM",
        Sunday: "11:00 AM - 9:00 PM",
      },
      image: "/elegant-restaurant-exterior-alpharetta-location.jpg",
    },
    {
      name: "Cary",
      address: "1400 Kildaire Farm Rd, Cary, NC 27511",
      phone: "(919) 467-6500",
      hours: {
        "Monday - Thursday": "11:00 AM - 10:00 PM",
        "Friday - Saturday": "11:00 AM - 11:00 PM",
        Sunday: "11:00 AM - 9:00 PM",
      },
      image: "/elegant-italian-restaurant-interior-warm-lighting-.jpg",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      <HeroCarousel title="Our Location" subtitle="" description="" />

      <div className="max-w-6xl mx-auto px-4 py-16 pt-32">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-amber-900 mb-4">Visit Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Experience authentic Italian dining at our beautiful locations. Each restaurant offers the same commitment
            to quality, hospitality, and traditional Italian cuisine.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {locations.map((location, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img
                src={location.image || "/placeholder.svg"}
                alt={`${location.name} location`}
                className="w-full h-64 object-cover"
              />
              <div className="p-8">
                <h3 className="text-2xl font-serif text-amber-900 mb-4">{location.name}</h3>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Address</h4>
                    <p className="text-gray-600">{location.address}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Phone</h4>
                    <p className="text-gray-600">{location.phone}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Hours</h4>
                    <div className="space-y-1">
                      {Object.entries(location.hours).map(([day, hours]) => (
                        <div key={day} className="flex justify-between">
                          <span className="text-gray-600">{day}:</span>
                          <span className="text-gray-600">{hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <button className="w-full bg-amber-700 text-white py-3 px-6 rounded-lg hover:bg-amber-800 transition-colors">
                    Get Directions
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
