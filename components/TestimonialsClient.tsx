import Image from "next/image";
import { Star } from "lucide-react";

import { urlFor } from "@/sanity/lib/image";
import type { Testimonial } from "@/lib/types/testimonials";

interface Props {
  testimonials: Testimonial[];
}

export default function TestimonialsClient({ testimonials }: Props) {
  if (!testimonials.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <h2 className="mb-12 text-center text-3xl font-bold">
        What Our Customers Say
      </h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial._id}
            className="rounded-3xl border bg-white p-8"
          >
            <div className="mb-5 flex items-center gap-4">
              {testimonial.image && (
                <Image
                  src={urlFor(testimonial.image).width(64).height(64).url()}
                  alt={testimonial.name}
                  width={64}
                  height={64}
                  className="h-16 w-16 rounded-full object-cover"
                />
              )}

              <div>
                <h4 className="font-semibold">{testimonial.name}</h4>

                {testimonial.role && (
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                )}
              </div>
            </div>

            <div className="mb-4 flex">
              {Array.from({ length: testimonial.rating }).map((_, index) => (
                <Star
                  key={index}
                  size={18}
                  className="fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>

            <p className="italic text-gray-600">"{testimonial.review}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}
