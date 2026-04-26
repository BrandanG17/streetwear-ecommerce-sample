import Footer from "./components/Footer";
import HeroCarousel from "./components/HeroCarousel";
import ProductCard from "./components/ProductCard";

import Header from "./components/Header";
import { heroImages, products } from "./data/data";

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      {/* Hero Carousel */}
      <HeroCarousel images={heroImages} />

      {/* Featured Products */}
      <section id="products" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white py-6 text-black">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold">About Us</h2>
          <h3 className="text-2xl font-semibold mb-4">- 3011 STREETWEAR -</h3>
          <p className="text-gray-700">
            Inspired by urban and street culture, we speak your style. Black,
            white, and red — simple, raw, and always in motion.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
