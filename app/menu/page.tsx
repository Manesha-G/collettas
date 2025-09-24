import { HeroCarousel } from "@/components/hero-carousel"
import { Navigation } from "@/components/navigation"

export default function MenuPage() {
  const menuSections = [
    {
      title: "Antipasti",
      items: [
        {
          name: "Burrata Caprese",
          price: "$18",
          description: "Fresh burrata, heirloom tomatoes, basil, balsamic glaze",
        },
        {
          name: "Antipasto della Casa",
          price: "$24",
          description: "Selection of cured meats, cheeses, olives, and vegetables",
        },
        { name: "Arancini", price: "$14", description: "Crispy risotto balls with marinara sauce" },
      ],
    },
    {
      title: "Pasta",
      items: [
        { name: "Pappardelle Bolognese", price: "$26", description: "House-made pasta with traditional meat sauce" },
        { name: "Cacio e Pepe", price: "$22", description: "Spaghetti with pecorino romano and black pepper" },
        { name: "Seafood Risotto", price: "$32", description: "Arborio rice with fresh seafood and saffron" },
      ],
    },
    {
      title: "Secondi",
      items: [
        { name: "Osso Buco", price: "$38", description: "Braised veal shank with saffron risotto" },
        { name: "Branzino", price: "$34", description: "Mediterranean sea bass with lemon and herbs" },
        { name: "Pollo Parmigiana", price: "$28", description: "Breaded chicken breast with marinara and mozzarella" },
      ],
    },
    {
      title: "Pizza",
      items: [
        { name: "Margherita", price: "$18", description: "San Marzano tomatoes, fresh mozzarella, basil" },
        { name: "Prosciutto e Funghi", price: "$24", description: "Prosciutto di Parma, mushrooms, mozzarella" },
        {
          name: "Quattro Stagioni",
          price: "$26",
          description: "Four seasons pizza with artichokes, olives, ham, mushrooms",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      <HeroCarousel title="View Menu" subtitle="" description="" />

      <div className="max-w-6xl mx-auto px-4 py-16 pt-32">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-amber-900 mb-4">Our Menu</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our collection of authentic Italian dishes, crafted with the finest ingredients and traditional
            techniques passed down through generations.
          </p>
        </div>

        <div className="grid gap-12">
          {menuSections.map((section, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-3xl font-serif text-amber-900 mb-8 text-center border-b border-amber-200 pb-4">
                {section.title}
              </h3>
              <div className="space-y-6">
                {section.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="text-xl font-semibold text-gray-900 mb-2">{item.name}</h4>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                    <div className="text-xl font-semibold text-amber-700 ml-4">{item.price}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
