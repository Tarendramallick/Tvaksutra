"use client"

import { useState, useEffect } from "react"
import { ShoppingCart, Search, Menu, Star, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export default function TvaksutraHomepage() {
  const [cartItems, setCartItems] = useState(0)
  const [favorites, setFavorites] = useState<number[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  const addToCart = () => {
    setCartItems((prev) => prev + 1)
  }

  const featuredProducts = [
    {
      id: 1,
      name: "Neem & Turmeric Face Cleanser",
      price: "₹899",
      originalPrice: "₹1,199",
      image: "/neem-turmeric-face-cleanser-bottle-ayurvedic-skinc.png",
      rating: 4.8,
      reviews: 124,
      badge: "Bestseller",
    },
    {
      id: 2,
      name: "Argan & Bhringraj Hair Oil",
      price: "₹1,299",
      originalPrice: "₹1,599",
      image: "/bhringraj-argan-hair-oil-bottle-ayurvedic-haircare.png",
      rating: 4.9,
      reviews: 89,
      badge: "New",
    },
    {
      id: 3,
      name: "Rose & Sandalwood Night Serum",
      price: "₹1,599",
      originalPrice: "₹1,999",
      image: "/rose-sandalwood-night-serum-bottle-luxury-ayurvedi.png",
      rating: 4.7,
      reviews: 156,
      badge: "Limited Edition",
    },
    {
      id: 4,
      name: "Aloe & Mint Cooling Gel",
      price: "₹699",
      originalPrice: "₹899",
      image: "/aloe-mint-cooling-gel-jar-ayurvedic-summer-skincar.png",
      rating: 4.6,
      reviews: 203,
      badge: "Summer Special",
    },
  ]

  const categories = [
    { name: "Face Care", image: "/ayurvedic-face-care-products-collection.png", count: "24 Products" },
    { name: "Hair Care", image: "/ayurvedic-hair-care-oils-collection.png", count: "18 Products" },
    { name: "Body Care", image: "/ayurvedic-body-care-products-collection.png", count: "16 Products" },
    { name: "Wellness", image: "/ayurvedic-wellness-products-collection.png", count: "12 Products" },
  ]

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-background z-50 flex items-center justify-center">
        <div className="text-center relative">
          {/* Main logo and loading content */}
          <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mb-6 mx-auto animate-pulse">
            <img
              src="/ayurvedic-preloader-mandala.png"
              alt="Tvaksutra Loading"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <h1 className="text-4xl font-serif font-bold text-foreground mb-4 animate-fade-in">Tvaksutra</h1>
          <p className="text-muted-foreground mb-8 animate-fade-in delay-300">Ancient Wisdom, Modern Beauty</p>

          {/* Loading animation */}
          <div className="flex space-x-2 justify-center">
            <div className="w-3 h-3 bg-primary rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-primary rounded-full animate-bounce delay-100"></div>
            <div className="w-3 h-3 bg-primary rounded-full animate-bounce delay-200"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center relative overflow-hidden">
                <img
                  src="/tvaksutra-logo-ayurvedic-symbol.png"
                  alt="Tvaksutra Logo"
                  className="w-full h-full object-cover"
                />
                <span className="absolute inset-0 flex items-center justify-center text-primary-foreground font-bold text-lg font-serif bg-primary/80">
                  T
                </span>
              </div>
              <h1 className="text-2xl font-serif font-bold text-foreground">Tvaksutra</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                Home
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                Products
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                About
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                Blog
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                Contact
              </a>
            </nav>

            {/* Search and Cart */}
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2">
                <Input placeholder="Search products..." className="w-64" />
                <Button size="icon" variant="ghost">
                  <Search className="h-4 w-4" />
                </Button>
              </div>

              <Button size="icon" variant="ghost" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartItems > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                    {cartItems}
                  </Badge>
                )}
              </Button>

              {/* Mobile Menu */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button size="icon" variant="ghost" className="md:hidden">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <nav className="flex flex-col space-y-4 mt-8">
                    <a href="#" className="text-foreground hover:text-primary transition-colors">
                      Home
                    </a>
                    <a href="#" className="text-foreground hover:text-primary transition-colors">
                      Products
                    </a>
                    <a href="#" className="text-foreground hover:text-primary transition-colors">
                      About
                    </a>
                    <a href="#" className="text-foreground hover:text-primary transition-colors">
                      Blog
                    </a>
                    <a href="#" className="text-foreground hover:text-primary transition-colors">
                      Contact
                    </a>
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <section className="relative min-h-screen flex items-center justify-center px-4">
        {/* Background hero image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/elegant-ayurvedic-skincare-products-arranged-with-.png"
            alt="Ayurvedic skincare products with natural ingredients"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/80"></div>
        </div>

        {/* Floating product images */}
        <div className="absolute top-1/4 left-8 hidden lg:block z-10">
          <img
            src="/neem-turmeric-face-cleanser-bottle-ayurvedic-skinc.png"
            alt="Neem & Turmeric Face Cleanser"
            className="w-32 h-32 rounded-xl shadow-lg transform rotate-12 hover:rotate-6 transition-transform duration-300 opacity-80"
          />
        </div>

        <div className="absolute top-1/3 right-12 hidden lg:block z-10">
          <img
            src="/bhringraj-argan-hair-oil-bottle-ayurvedic-haircare.png"
            alt="Argan & Bhringraj Hair Oil"
            className="w-28 h-28 rounded-xl shadow-lg transform -rotate-12 hover:-rotate-6 transition-transform duration-300 opacity-80"
          />
        </div>

        <div className="absolute bottom-1/4 left-16 hidden lg:block z-10">
          <img
            src="/rose-sandalwood-night-serum-bottle-luxury-ayurvedi.png"
            alt="Rose & Sandalwood Night Serum"
            className="w-24 h-24 rounded-xl shadow-lg transform rotate-6 hover:rotate-3 transition-transform duration-300 opacity-80"
          />
        </div>

        <div className="absolute bottom-1/3 right-6 hidden lg:block z-10">
          <img
            src="/aloe-mint-cooling-gel-jar-ayurvedic-summer-skincar.png"
            alt="Aloe & Mint Cooling Gel"
            className="w-20 h-20 rounded-xl shadow-lg transform -rotate-6 hover:-rotate-3 transition-transform duration-300 opacity-80"
          />
        </div>

        {/* Main content - now in foreground */}
        <div className="container mx-auto text-center relative z-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6">
              Ancient Wisdom,
              <span className="text-primary block">Modern Beauty</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Discover the transformative power of Ayurvedic skincare and haircare, crafted with pure botanicals and
              time-honored traditions from India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-6">
                Shop Collection
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent">
                Learn About Ayurveda
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4 relative">
        <div className="absolute inset-0 opacity-5">
          <img
            src="/ayurvedic-botanical-pattern-background.png"
            alt="Botanical pattern"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-serif font-bold text-foreground mb-4">Shop by Category</h3>
            <p className="text-muted-foreground text-lg">
              Explore our curated collections of Ayurvedic beauty essentials
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Card
                key={index}
                className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-border/50 relative overflow-hidden"
              >
                <div className="absolute top-2 right-2 opacity-20">
                  <img src="/ayurvedic-leaf-decoration.png" alt="Leaf decoration" className="w-6 h-6" />
                </div>
                <CardContent className="p-6 text-center">
                  <div className="mb-4 overflow-hidden rounded-lg">
                    <img
                      src={
                        category.image ||
                        "/placeholder.svg?height=200&width=300&query=" +
                          encodeURIComponent(
                            `${category.name.toLowerCase() || "/placeholder.svg"} ayurvedic products natural ingredients`,
                          )
                      }
                      alt={category.name}
                      className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">{category.name}</h4>
                  <p className="text-sm text-muted-foreground">{category.count}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 bg-card/30 relative">
        <div className="absolute inset-0 opacity-10">
          <img src="/natural-texture-background.png" alt="Natural texture" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-serif font-bold text-foreground mb-4">Featured Products</h3>
            <p className="text-muted-foreground text-lg">Handpicked favorites loved by our community</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 border-border/50">
                <CardHeader className="p-0 relative">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-3 left-3 bg-secondary text-secondary-foreground">
                      {product.badge}
                    </Badge>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="absolute top-3 right-3 bg-background/80 hover:bg-background"
                      onClick={() => toggleFavorite(product.id)}
                    >
                      <Heart
                        className={`h-4 w-4 ${favorites.includes(product.id) ? "fill-red-500 text-red-500" : "text-muted-foreground"}`}
                      />
                    </Button>
                  </div>
                </CardHeader>

                <CardContent className="p-4">
                  <h4 className="font-semibold text-foreground mb-2 line-clamp-2">{product.name}</h4>
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground ml-2">({product.reviews})</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-foreground">{product.price}</span>
                    <span className="text-sm text-muted-foreground line-through">{product.originalPrice}</span>
                  </div>
                </CardContent>

                <CardFooter className="p-4 pt-0">
                  <Button className="w-full" onClick={addToCart}>
                    Add to Cart
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-card/20 relative">
        <div className="absolute inset-0 opacity-5">
          <img src="/ayurvedic-mandala-pattern.png" alt="Mandala pattern" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-serif font-bold text-foreground mb-4">What Our Customers Say</h3>
            <p className="text-muted-foreground text-lg">Real stories from our Ayurvedic beauty community</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Priya Sharma",
                location: "Mumbai",
                review:
                  "The Neem & Turmeric cleanser transformed my skin completely. My acne cleared up in just 3 weeks!",
                rating: 5,
                image: "/indian-woman-smiling-beautiful-skin-portrait.png",
              },
              {
                name: "Anita Patel",
                location: "Delhi",
                review:
                  "I've been using the Bhringraj hair oil for 2 months. My hair is stronger and shinier than ever.",
                rating: 5,
                image: "/placeholder-l1zrx.png",
              },
              {
                name: "Meera Reddy",
                location: "Bangalore",
                review: "The Rose & Sandalwood serum is pure luxury. My skin feels so nourished and glowing.",
                rating: 5,
                image: "/placeholder-30wl2.png",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="p-6 text-center relative overflow-hidden">
                <div className="absolute top-3 left-3 opacity-20">
                  <img src="/quote-mark-ayurvedic-style.png" alt="Quote decoration" className="w-8 h-8" />
                </div>
                <div className="mb-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full mx-auto mb-4 object-cover border-2 border-primary/20"
                  />
                  <div className="flex justify-center mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 italic">"{testimonial.review}"</p>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Ingredients Showcase Section */}
      <section className="py-16 px-4 relative">
        <div className="absolute inset-0 opacity-10">
          <img src="/herb-garden-background-ayurvedic.png" alt="Herb garden" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-serif font-bold text-foreground mb-4">Pure Ayurvedic Ingredients</h3>
            <p className="text-muted-foreground text-lg">Discover the power of nature's finest botanicals</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              { name: "Turmeric", benefit: "Anti-inflammatory", image: "/turmeric-root-powder-ayurvedic.png" },
              { name: "Neem", benefit: "Purifying", image: "/neem-leaves-fresh-ayurvedic.png" },
              { name: "Rose", benefit: "Hydrating", image: "/rose-petals-dried-ayurvedic.png" },
              { name: "Sandalwood", benefit: "Soothing", image: "/sandalwood-powder-ayurvedic.png" },
              { name: "Bhringraj", benefit: "Hair Growth", image: "/bhringraj-leaves-ayurvedic.png" },
              { name: "Aloe Vera", benefit: "Healing", image: "/aloe-vera-gel-fresh-ayurvedic.png" },
            ].map((ingredient, index) => (
              <div key={index} className="text-center group relative">
                <div className="mb-4 overflow-hidden rounded-full relative">
                  <img
                    src={ingredient.image || "/placeholder.svg"}
                    alt={ingredient.name}
                    className="w-20 h-20 mx-auto rounded-full object-cover group-hover:scale-110 transition-transform duration-300 border-2 border-primary/20"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-full"></div>
                </div>
                <h4 className="font-semibold text-foreground mb-1">{ingredient.name}</h4>
                <p className="text-xs text-muted-foreground">{ingredient.benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4 relative">
        <div className="absolute inset-0 opacity-5">
          <img src="/handmade-paper-texture-ayurvedic.png" alt="Paper texture" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 opacity-20">
                <img src="/ayurvedic-symbol-om.png" alt="Om symbol" className="w-12 h-12" />
              </div>
              <h3 className="text-3xl font-serif font-bold text-foreground mb-6">
                Rooted in Tradition, Crafted for Today
              </h3>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                At Tvaksutra, we believe in the timeless wisdom of Ayurveda. Our products are carefully formulated using
                authentic Indian botanicals, traditional recipes, and modern science to bring you the best of both
                worlds.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">100% Natural Ingredients</h4>
                    <p className="text-muted-foreground">Sourced directly from organic farms across India</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">Ancient Formulations</h4>
                    <p className="text-muted-foreground">Based on 5000-year-old Ayurvedic texts and practices</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">Sustainable & Ethical</h4>
                    <p className="text-muted-foreground">Supporting local communities and eco-friendly practices</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">Handcrafted Excellence</h4>
                    <p className="text-muted-foreground">Small-batch production ensuring quality and freshness</p>
                  </div>
                </div>
              </div>

              <div className="bg-card/30 p-6 rounded-lg border border-border/50 mb-6">
                <h4 className="font-serif font-semibold text-foreground mb-3">Our Heritage Story</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Founded by Ayurvedic practitioners with generations of knowledge, Tvaksutra was born from a desire to
                  share authentic Indian beauty secrets with the world. Each recipe is carefully preserved from ancient
                  manuscripts and enhanced with modern extraction techniques to deliver maximum potency.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <div className="w-12 h-12 mx-auto mb-2 bg-primary/10 rounded-full flex items-center justify-center">
                    <img src="/organic-certified-badge.png" alt="Organic certified" className="w-8 h-8" />
                  </div>
                  <p className="text-sm font-medium text-foreground">Organic Certified</p>
                </div>
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <div className="w-12 h-12 mx-auto mb-2 bg-primary/10 rounded-full flex items-center justify-center">
                    <img src="/cruelty-free-badge.png" alt="Cruelty free" className="w-8 h-8" />
                  </div>
                  <p className="text-sm font-medium text-foreground">Cruelty Free</p>
                </div>
              </div>

              <Button size="lg" className="w-full sm:w-auto">
                Discover Our Story
              </Button>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl"></div>
              <img
                src="/ayurvedic-herbs-ingredients-traditional-preparation.png"
                alt="Traditional Ayurvedic herbs and ingredients being prepared"
                className="w-full rounded-2xl shadow-lg relative z-10"
              />
              <div className="absolute -bottom-2 -right-2 opacity-30">
                <img src="/ayurvedic-border-decoration.png" alt="Border decoration" className="w-16 h-16" />
              </div>
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <img src="/mortar-pestle-ayurvedic.png" alt="Traditional mortar and pestle" className="w-10 h-10" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                <img src="/ayurvedic-scales-balance.png" alt="Traditional scales" className="w-8 h-8" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 px-4 bg-primary/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img src="/placeholder-845wr.png" alt="Ayurvedic pattern" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto text-center relative z-10">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-3xl font-serif font-bold text-foreground mb-4">Join Our Wellness Journey</h3>
            <p className="text-muted-foreground text-lg mb-8">
              Get exclusive access to Ayurvedic beauty tips, new product launches, and special offers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input placeholder="Enter your email" className="flex-1" />
              <Button className="px-8">Subscribe</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card py-12 px-4 border-t border-border relative">
        <div className="absolute inset-0 opacity-5">
          <img src="/footer-pattern-ayurvedic.png" alt="Footer pattern" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="relative">
              <div className="absolute -top-2 -left-2 opacity-20">
                <img src="/lotus-flower-ayurvedic.png" alt="Lotus decoration" className="w-8 h-8" />
              </div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-bold font-serif">T</span>
                </div>
                <h4 className="text-xl font-serif font-bold text-foreground">Tvaksutra</h4>
              </div>
              <p className="text-muted-foreground mb-4">Ancient Ayurvedic wisdom meets modern beauty science.</p>
            </div>

            <div>
              <h5 className="font-semibold text-foreground mb-4">Shop</h5>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Face Care
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Hair Care
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Body Care
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Wellness
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="font-semibold text-foreground mb-4">Support</h5>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Shipping Info
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Returns
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="font-semibold text-foreground mb-4">Connect</h5>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    YouTube
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Blog
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Tvaksutra. All rights reserved. Made with love and ancient wisdom.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
