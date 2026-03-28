import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryBar from "@/components/CategoryBar";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { combos, pizzas } from "@/data/products";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-pizza-gray bg-opacity-30">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <CategoryBar />
        
        <div className="max-w-7xl mx-auto px-4 py-12">
          {/* Combo Section */}
          <div className="mb-12">
            <div className="flex justify-between items-center border-b-2 border-pizza-green pb-2 mb-6">
              <h2 className="text-3xl font-bold text-pizza-green uppercase tracking-wide">
                Khuyến mãi Combos
              </h2>
              <button className="text-pizza-green hover:text-pizza-red text-sm font-semibold transition-colors uppercase flex items-center gap-1 group">
                Xem thêm
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {combos.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          {/* Pizza Section */}
          <div className="mb-8">
            <div className="flex justify-between items-center border-b-2 border-pizza-green pb-2 mb-6">
              <h2 className="text-3xl font-bold text-pizza-green uppercase tracking-wide">
                Pizza
              </h2>
              <button className="text-pizza-green hover:text-pizza-red text-sm font-semibold transition-colors uppercase flex items-center gap-1 group">
                Xem thêm
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {pizzas.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
