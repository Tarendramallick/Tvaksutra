"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function ProductGallery() {
  const products = [
    {
      id: 1,
      name: "Kumkumadi Face Oil",
      price: "₹2,299",
      image: "/placeholder-k0liz.png",
      badge: "Premium",
    },
    {
      id: 2,
      name: "Amla Hair Mask",
      price: "₹899",
      image: "/placeholder-cyons.png",
      badge: "Natural",
    },
    {
      id: 3,
      name: "Chandan Face Pack",
      price: "₹699",
      image: "/placeholder-u7q1y.png",
      badge: "Traditional",
    },
    {
      id: 4,
      name: "Brahmi Hair Serum",
      price: "₹1,199",
      image: "/placeholder-nud4s.png",
      badge: "Bestseller",
    },
    {
      id: 5,
      name: "Manjistha Body Scrub",
      price: "₹799",
      image: "/placeholder-uqoka.png",
      badge: "New",
    },
    {
      id: 6,
      name: "Ashwagandha Night Cream",
      price: "₹1,599",
      image: "/placeholder-imza0.png",
      badge: "Anti-aging",
    },
  ]

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-serif font-bold text-foreground mb-4">Complete Product Range</h3>
          <p className="text-muted-foreground text-lg">Explore our full collection of Ayurvedic beauty essentials</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card key={product.id} className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 left-3 bg-secondary text-secondary-foreground">
                    {product.badge}
                  </Badge>
                </div>
                <div className="p-6">
                  <h4 className="font-semibold text-foreground mb-2">{product.name}</h4>
                  <p className="text-lg font-bold text-primary">{product.price}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
