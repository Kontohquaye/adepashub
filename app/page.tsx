import NewArrivals from "@/components/Arrival";
import FeaturedProducts from "@/components/Featured/Featured";
import FlashSale from "@/components/Flashsale/FlashSale";
import Hero from "@/components/Hero";
// import Navbar from "@/components/Navbar";
// import Newsletter from "@/components/Newsletter";
import Testimonials from "@/components/Reviews";
import ShopByCategory from "@/components/ShopByCategory";
import WhyShop from "@/components/ShopWithUs";
import TrendingProducts from "@/components/Trending";

export default function Home() {
  return (
    <div className="home">
      {/* <Navbar /> */}
      <Hero />
      <FlashSale />
      <TrendingProducts />
      <NewArrivals />
      <ShopByCategory />
      <FeaturedProducts />
      <WhyShop />
      <Testimonials />
      {/* <Newsletter /> */}
    </div>
  );
}
