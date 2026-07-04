import { benefits } from "@/lib/data";

export default function WhyShop() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-12 text-center text-3xl font-bold">
          Why Shop With Us?
        </h2>

        <div className="grid gap-8 md:grid-cols-4">
          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl bg-white p-8 text-center shadow-sm"
              >
                <Icon className="mx-auto mb-5 text-pink-500" size={36} />

                <h3 className="font-semibold">{item.title}</h3>

                <p className="mt-3 text-sm text-gray-600">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
