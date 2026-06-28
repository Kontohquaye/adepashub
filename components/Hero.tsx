import {
  ArrowRight,
  BadgePercent,
  Headphones,
  ShieldCheck,
  Truck,
  Trophy,
} from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On all orders over $100",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    description: "100% secure payment",
  },
  {
    icon: Trophy,
    title: "High Quality",
    description: "Premium & Durable",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Dedicated support",
  },
];

export default function Hero() {
  return (
    <section className="mx-auto max-w-7xl rounded-[36px] bg-white p-5 md:p-8 lg:p-10">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr_0.8fr]">
        {/* Left */}

        <div className="flex flex-col justify-center">
          <h1 className="max-w-xl text-5xl font-bold leading-tight text-[#14211F] md:text-6xl lg:text-7xl">
            Exquisite design combined with functionalities
          </h1>

          <p className="mt-8 max-w-lg text-lg leading-8 text-gray-500">
            Pellentesque ullamcorper dignissim condimentum volutpat consequat
            mauris nunc lacinia quis.
          </p>

          <button className="mt-12 flex w-fit items-center gap-5 rounded-full bg-white px-6 py-4 shadow-lg transition hover:-translate-y-1">
            <div className="flex -space-x-3">
              <img
                src="https://i.pravatar.cc/100?img=1"
                className="h-10 w-10 rounded-full border-2 border-white"
              />

              <img
                src="https://i.pravatar.cc/100?img=2"
                className="h-10 w-10 rounded-full border-2 border-white"
              />

              <img
                src="https://i.pravatar.cc/100?img=3"
                className="h-10 w-10 rounded-full border-2 border-white"
              />
            </div>

            <span className="font-medium text-gray-700">
              Contact with our expert
            </span>
          </button>
        </div>

        {/* Center Card */}

        <div className="relative overflow-hidden rounded-4xl bg-[#BAC3B5]">
          <div className="absolute left-6 top-6 rounded-2xl bg-white p-5 shadow-xl">
            <p className="font-semibold text-black">Wooden Chair</p>
            <p className="mt-1 text-xl font-semibold text-green-700">$199</p>
          </div>

          <img
            src="/images/chair-room.jpg"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right */}

        <div className="flex flex-col gap-6">
          <div className="relative flex-1 overflow-hidden rounded-[32px] bg-[#DFECE9] p-6">
            <div className="absolute left-6 top-6 rounded-2xl bg-white p-5 shadow-lg">
              <p className="font-semibold">Pretium Elite</p>
              <p className="mt-1 text-xl font-semibold text-green-700">$130</p>
            </div>

            <img
              src="/images/chair.png"
              alt=""
              className="mx-auto mt-20 w-72"
            />

            <button className="absolute bottom-6 left-6 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg transition hover:scale-105">
              <ArrowRight size={24} />
            </button>
          </div>

          <div className="flex items-center gap-5 rounded-[28px] bg-gradient-to-br from-emerald-900 to-emerald-700 p-8 text-white">
            <div className="rounded-2xl bg-white/10 p-4">
              <BadgePercent size={30} />
            </div>

            <div>
              <h2 className="text-3xl font-bold">25% OFF</h2>

              <p className="mt-1 text-white/80">On your first order</p>

              <button className="mt-4 flex items-center gap-2 font-semibold">
                Shop Now
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Features */}

      <div className="mt-10 grid divide-y rounded-3xl border border-gray-200 bg-[#F6FAF9] md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4">
        {features.map((item) => (
          <div key={item.title} className="flex items-center gap-5 p-8">
            <div className="rounded-full bg-white p-4 shadow">
              <item.icon className="text-emerald-700" />
            </div>

            <div>
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
