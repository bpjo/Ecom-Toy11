import HeroSection from "@/components/HeroSection";
import ShopByAge from "@/components/ShopByAge";
import ShopByCategory from "@/components/ShopByCategory";
import BestSellersSection from "@/components/BestSellersSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="w-full pt-16 md:pt-0 pb-24 md:pb-0">
      <HeroSection />
      <ShopByCategory />
      {/* Banner Between Shop By Category and Shop By Age */}
      <div className="w-full">
        <img 
          src="/banner.jpg" 
          alt="Promotional Banner" 
          className="w-full h-auto object-cover"
        />
      </div>
      <ShopByAge />
      <BestSellersSection />
      
      {/* Rest of homepage content will go here */}
      <div className="w-full bg-yellow-100 py-8 md:py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-4xl lg:text-6xl font-bold text-red-600 mb-2 md:mb-4">Welcome to World Toy Center</h2>
          <p className="text-base md:text-lg lg:text-2xl text-red-600">Explore our amazing collection of toys for all ages!</p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
