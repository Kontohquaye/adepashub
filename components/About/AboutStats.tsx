import type { Stat } from "@/lib/types/stat";

interface Props {
  stats: Stat[];
}

export default function AboutStats({ stats }: Props) {
  return (
    stats && (
      <section className="py-24">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-8 px-6">
          {stats.map((stat) => (
            <div
              key={stat._id}
              className="w-full rounded-3xl border bg-white p-10 text-center sm:w-[320px]"
            >
              <h2 className="text-5xl font-bold text-pink-500">{stat.value}</h2>

              <p className="mt-3 text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    )
  );
}
