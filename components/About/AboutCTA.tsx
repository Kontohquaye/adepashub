import Link from "next/link";

export default function AboutCTA() {
  return (
    <section className="bg-black py-24 text-white">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-4xl font-bold">
          Ready to discover your next favorite product?
        </h2>

        <p className="mt-4 text-gray-300">
          Browse our latest collections and experience shopping made simple.
        </p>

        <Link
          href="/shop"
          className="mt-10 inline-flex rounded-xl bg-pink-500 px-8 py-4 font-semibold transition hover:bg-pink-600"
        >
          Explore Shop
        </Link>
      </div>
    </section>
  );
}
