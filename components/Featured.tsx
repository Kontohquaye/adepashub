import Image from "next/image";
import { Button } from "@/components/ui/button";
import AddToCartBtn from "./AddToCart";
import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Luxury Wig",
    price: "$120",
    image: "https://picsum.photos/seed/wig/500/500",
  },
  {
    id: 2,
    name: "Women's Handbag",
    price: "$65",
    image: "https://picsum.photos/seed/bag/500/500",
  },
  {
    id: 3,
    name: "Fashion Sneakers",
    price: "$95",
    image: "https://picsum.photos/seed/shoes/500/500",
  },
  {
    id: 4,
    name: "Smart Watch",
    price: "$180",
    image: "https://picsum.photos/seed/watch/500/500",
  },
  {
    id: 5,
    name: "Modern Sofa",
    price: "$420",
    image: "https://picsum.photos/seed/sofa/500/500",
  },
  {
    id: 6,
    name: "Sedan Car",
    price: "$18,500",
    image: "https://picsum.photos/seed/car/500/500",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10">
        <span className="rounded-full bg-pink-100 px-3 py-1 text-sm font-medium text-pink-600">
          Featured
        </span>

        <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
          Featured Products
        </h2>

        <p className="mt-2 text-gray-600">
          Explore some of our most loved products across every category.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <article
            key={product.id}
            className="group overflow-hidden rounded-3xl border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative aspect-square overflow-hidden">
              <Link
                href={`/products/${product.id}`}
                className="absolute inset-0 z-10"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </Link>
            </div>

            <div className="space-y-4 p-5">
              <div>
                <Link href={`/products/${product.id}`}>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {product.name}
                  </h3>
                </Link>

                <p className="mt-1 text-xl font-bold text-pink-600">
                  {product.price}
                </p>
              </div>

              <AddToCartBtn />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
