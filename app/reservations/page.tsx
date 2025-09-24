import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, MapPin, Phone } from "lucide-react"
import HeroCarousel from "@/components/hero-carousel"
import { Navigation } from "@/components/navigation"

export default function Reservations() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section>
        <HeroCarousel
          title="Make a Reservation"
          subtitle="Join us for an unforgettable Italian dining experience"
          description="Reserve your table at Colletta and experience authentic Italian cuisine in a warm, welcoming atmosphere"
          showButtons={false}
        />
      </section>

      {/* Reservation Form */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <Card className="shadow-2xl">
              <CardHeader>
                <CardTitle className="text-3xl font-serif font-bold text-gray-900 text-center">
                  Reserve Your Table
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName" className="text-sm font-medium text-gray-700 uppercase tracking-wide">
                      First Name
                    </Label>
                    <Input id="firstName" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="text-sm font-medium text-gray-700 uppercase tracking-wide">
                      Last Name
                    </Label>
                    <Input id="lastName" className="mt-1" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700 uppercase tracking-wide">
                    Email
                  </Label>
                  <Input id="email" type="email" className="mt-1" />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-sm font-medium text-gray-700 uppercase tracking-wide">
                    Phone Number
                  </Label>
                  <Input id="phone" type="tel" className="mt-1" />
                </div>

                <div>
                  <Label htmlFor="location" className="text-sm font-medium text-gray-700 uppercase tracking-wide">
                    Location
                  </Label>
                  <Select>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select a location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="atlanta">Atlanta - Avalon</SelectItem>
                      <SelectItem value="cary">Cary</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="date" className="text-sm font-medium text-gray-700 uppercase tracking-wide">
                      Date
                    </Label>
                    <Input id="date" type="date" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="time" className="text-sm font-medium text-gray-700 uppercase tracking-wide">
                      Time
                    </Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5:00">5:00 PM</SelectItem>
                        <SelectItem value="5:30">5:30 PM</SelectItem>
                        <SelectItem value="6:00">6:00 PM</SelectItem>
                        <SelectItem value="6:30">6:30 PM</SelectItem>
                        <SelectItem value="7:00">7:00 PM</SelectItem>
                        <SelectItem value="7:30">7:30 PM</SelectItem>
                        <SelectItem value="8:00">8:00 PM</SelectItem>
                        <SelectItem value="8:30">8:30 PM</SelectItem>
                        <SelectItem value="9:00">9:00 PM</SelectItem>
                        <SelectItem value="9:30">9:30 PM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="guests" className="text-sm font-medium text-gray-700 uppercase tracking-wide">
                      Guests
                    </Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Guests" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Guest</SelectItem>
                        <SelectItem value="2">2 Guests</SelectItem>
                        <SelectItem value="3">3 Guests</SelectItem>
                        <SelectItem value="4">4 Guests</SelectItem>
                        <SelectItem value="5">5 Guests</SelectItem>
                        <SelectItem value="6">6 Guests</SelectItem>
                        <SelectItem value="7">7 Guests</SelectItem>
                        <SelectItem value="8">8 Guests</SelectItem>
                        <SelectItem value="9+">9+ Guests</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="requests" className="text-sm font-medium text-gray-700 uppercase tracking-wide">
                    Special Requests
                  </Label>
                  <Textarea
                    id="requests"
                    placeholder="Any special requests or dietary restrictions..."
                    className="mt-1"
                    rows={4}
                  />
                </div>

                <Button className="w-full bg-amber-800 hover:bg-amber-900 text-white py-4 text-base font-medium uppercase tracking-wide transition-all duration-300">
                  Make Reservation
                </Button>
              </CardContent>
            </Card>

            {/* Location Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl font-serif font-bold text-gray-900 mb-8">Our Locations</h3>
              </div>

              <Card className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <MapPin className="w-6 h-6 text-amber-800 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl font-serif font-semibold text-gray-900 mb-2">Atlanta - Avalon</h4>
                    <p className="text-gray-700">5600 Windward Pkwy, Alpharetta, GA 30005</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <Phone className="w-6 h-6 text-amber-800 flex-shrink-0" />
                  <span className="text-gray-700">(770) 817-8255</span>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-amber-800 mt-1 flex-shrink-0" />
                  <div className="text-gray-700">
                    <p>Mon-Thu: 5:00pm - 10:00pm</p>
                    <p>Fri-Sat: 5:00pm - 11:00pm</p>
                    <p>Sun: 5:00pm - 9:00pm</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <MapPin className="w-6 h-6 text-amber-800 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl font-serif font-semibold text-gray-900 mb-2">Cary</h4>
                    <p className="text-gray-700">1540 NW Maynard Rd, Cary, NC 27513</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <Phone className="w-6 h-6 text-amber-800 flex-shrink-0" />
                  <span className="text-gray-700">(919) 467-8255</span>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-amber-800 mt-1 flex-shrink-0" />
                  <div className="text-gray-700">
                    <p>Mon-Thu: 5:00pm - 10:00pm</p>
                    <p>Fri-Sat: 5:00pm - 11:00pm</p>
                    <p>Sun: 5:00pm - 9:00pm</p>
                  </div>
                </div>
              </Card>

              <div className="bg-amber-50 p-6 rounded-lg">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Reservation Policy</h4>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>• Reservations are recommended, especially for weekends</li>
                  <li>• Large parties (8+) require advance notice</li>
                  <li>• Please call for same-day reservations</li>
                  <li>• Cancellations appreciated with 2 hours notice</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
