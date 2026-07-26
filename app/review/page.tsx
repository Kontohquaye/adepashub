// // app/review/page.tsx

// import { cookies } from "next/headers";
// import { redirect } from "next/navigation";

// import ReviewPageClient from "@/components/ReviewPageClient";

// import type { ShippingInfo } from "@/lib/types/shipping";

// export default async function ReviewPage() {
//   const cookieStore = await cookies();

//   const shippingCookie = cookieStore.get("shipping-info");

//   if (!shippingCookie) {
//     redirect("/checkout");
//   }

//   const shipping = JSON.parse(shippingCookie.value) as ShippingInfo;

//   return <ReviewPageClient shipping={shipping} />;
// }

// app/review/page.tsx

import ReviewPageClient from "@/components/ReviewPageClient";

export default function ReviewPage() {
  return <ReviewPageClient />;
}
