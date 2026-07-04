import NewArrivals from "@/components/Arrival";
import { CarouselOrientation } from "@/components/Carousel";
import FeaturedProducts from "@/components/Featured";
import FlashSale from "@/components/FlashSale";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Newsletter from "@/components/Newsletter";
import Testimonials from "@/components/Reviews";
import ShopByCategory from "@/components/ShopByCategory";
import WhyShop from "@/components/ShopWithUs";
import TrendingProducts from "@/components/Trending";

export default function Home() {
  return (
    <div className="home">
      <Navbar />
      <Hero />
      <FlashSale />
      <TrendingProducts />
      <NewArrivals />
      <ShopByCategory />
      <FeaturedProducts />
      <WhyShop />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}
