import Link from "next/link";

export default function AboutHero() {
  return (
    <section className="bg-pink-500 py-28 text-white">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <span className="rounded-full bg-white/20 px-4 py-1 text-sm font-semibold">
          About Adepa's Hub
        </span>

        <h1 className="mt-6 text-5xl font-bold">
          Fashion, Beauty & Lifestyle All In One Place
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-pink-100">
          Adepa's Hub is committed to providing quality beauty products,
          fashionable accessories, and lifestyle essentials that help every
          customer look and feel their best.
        </p>

        <Link
          href="/shop"
          className="mt-10 inline-flex rounded-xl bg-black px-8 py-4 font-semibold text-white transition hover:bg-neutral-900"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}
