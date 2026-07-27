// import { reviews } from "@/lib/data";
// import { Star } from "lucide-react";

// export default function Testimonials() {
//   return (
//     <section className="mx-auto max-w-7xl px-6 py-16">
//       <h2 className="mb-12 text-center text-3xl font-bold">
//         What Our Customers Say
//       </h2>

//       <div className="grid gap-8 md:grid-cols-3">
//         {reviews.map((review) => (
//           <div key={review.name} className="rounded-3xl border p-8">
//             <div className="mb-4 flex">
//               {Array.from({ length: 5 }).map((_, i) => (
//                 <Star
//                   key={i}
//                   size={18}
//                   className="fill-yellow-400 text-yellow-400"
//                 />
//               ))}
//             </div>

//             <p className="italic text-gray-600">"{review.review}"</p>

//             <h4 className="mt-6 font-semibold">{review.name}</h4>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

import { sanityFetch } from "@/sanity/lib/live";
import { TESTIMONIALS_QUERY } from "@/sanity/lib/queries/testimonialQueries";

import TestimonialsClient from "./TestimonialsClient";
import { Testimonial } from "@/lib/types/testimonials";

export default async function Testimonials() {
  const { data } = await sanityFetch({
    query: TESTIMONIALS_QUERY,
  });

  return <TestimonialsClient testimonials={data as Testimonial[]} />;
}
