import { Button } from "@/components/ui/button";
import Background from "@/components/Background";
import { HeroCarousel } from "./HeroCarousel";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <Background />

      {/* CHANGED: 'flex-col-reverse' to 'flex-col' so text stays on top on mobile, then 'md:flex-row' handles side-by-side desktop display */}
      <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center gap-10 px-6 py-10 md:flex-row md:gap-16 md:px-8 md:py-16">
        {/* Text */}
        <div className="flex flex-1 flex-col justify-center gap-6 text-center md:gap-8 md:text-left">
          <h2 className="text-3xl font-bold leading-tight text-gray-100 sm:text-4xl md:text-5xl lg:text-6xl">
            What you{" "}
            <span className="bg-linear-to-r from-pink-400 via-fuchsia-500 to-rose-400 bg-clip-text text-transparent">
              Love
            </span>{" "}
            in One Store! ✨
          </h2>

          <p className="mx-auto max-w-lg text-base leading-7 text-stone-200 text-shadow-amber-200 sm:text-lg md:mx-0 md:leading-8 ">
            From flawless wigs and fashion essentials to reliable cars, shop
            products that match your lifestyle.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <Link href={"/shop"}>
              <Button className="rounded-full bg-pink-500 px-6 py-6 text-white hover:bg-pink-600">
                Start Shopping
              </Button>
            </Link>

            {/* <Button
              variant="outline"
              className="rounded-full border-pink-300 px-6 py-6 text-pink-600 hover:bg-pink-50"
            >
              Explore Collections
            </Button> */}
          </div>
        </div>

        {/* Carousel */}
        <div className="w-full flex-1 md:max-w-xl">
          <HeroCarousel
            images={["/bag.jpg", "/bag.jpg", "/bag.jpg", "/bag.jpg"]}
          />
        </div>
      </div>
    </section>
  );
}
