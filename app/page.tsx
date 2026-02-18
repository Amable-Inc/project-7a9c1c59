import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-gray-900">StepUp</div>
          <div className="hidden md:flex gap-8">
            <a href="#products" className="text-gray-600 hover:text-gray-900 transition">Products</a>
            <a href="#features" className="text-gray-600 hover:text-gray-900 transition">Features</a>
            <a href="#about" className="text-gray-600 hover:text-gray-900 transition">About</a>
          </div>
          <button className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
            Shop Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Step Into
                <span className="block text-blue-600">Comfort</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Discover premium footwear designed for your lifestyle. 
                Every step matters, make it count.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-gray-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition">
                  Shop Collection
                </button>
                <button className="border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-50 transition">
                  Learn More
                </button>
              </div>
            </div>
            <div className="relative h-[500px] rounded-3xl bg-gradient-to-br from-blue-100 to-purple-100 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-6xl">👟</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Featured Collection</h2>
            <p className="text-xl text-gray-600">Handpicked styles for every occasion</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Urban Runner", price: "$129", color: "from-slate-200 to-slate-300" },
              { name: "Classic Comfort", price: "$99", color: "from-amber-200 to-amber-300" },
              { name: "Elite Sport", price: "$159", color: "from-blue-200 to-blue-300" }
            ].map((product, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition group">
                <div className={`h-64 bg-gradient-to-br ${product.color} flex items-center justify-center group-hover:scale-105 transition`}>
                  <div className="text-6xl">👟</div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-blue-600">{product.price}</span>
                    <button className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-800 transition text-sm font-semibold">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-xl text-gray-600">Quality, comfort, and style in every pair</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: "✨", title: "Premium Quality", description: "Crafted with the finest materials for lasting durability" },
              { icon: "🚚", title: "Free Shipping", description: "Fast and free delivery on all orders over $50" },
              { icon: "🔄", title: "Easy Returns", description: "30-day hassle-free return policy" }
            ].map((feature, idx) => (
              <div key={idx} className="text-center">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Step Up Your Style?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of happy customers and find your perfect pair today.
          </p>
          <button className="bg-white text-gray-900 px-10 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition">
            Start Shopping
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-2xl font-bold text-gray-900 mb-4">StepUp</div>
          <p className="text-gray-600 mb-6">Premium footwear for every step of your journey</p>
          <div className="flex justify-center gap-6 text-gray-600">
            <a href="#" className="hover:text-gray-900 transition">Privacy</a>
            <a href="#" className="hover:text-gray-900 transition">Terms</a>
            <a href="#" className="hover:text-gray-900 transition">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
