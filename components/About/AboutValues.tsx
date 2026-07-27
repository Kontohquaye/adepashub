import { ShieldCheck, Sparkles, Truck } from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Quality Products",
    description: "Carefully selected items from trusted suppliers.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Reliable nationwide delivery you can depend on.",
  },
  {
    icon: Sparkles,
    title: "Customer First",
    description: "Exceptional service before and after every purchase.",
  },
];

export default function AboutValues() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-3xl bg-white p-8 shadow-sm"
            >
              <value.icon className="mb-6 h-10 w-10 text-pink-500" />

              <h3 className="text-xl font-bold">{value.title}</h3>

              <p className="mt-4 text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
