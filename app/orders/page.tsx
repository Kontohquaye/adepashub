import { auth } from "@/auth";
import { redirect } from "next/navigation";

import OrdersPageClient from "@/components/OrdersPageClient";
import { client } from "@/sanity/lib/client";
import { ORDERS_QUERY_BY_USER } from "@/sanity/lib/queries/orderQueries";

export default async function OrdersPage() {
  const session = await auth();

  // User must be signed in
  if (!session?.user?.id) {
    redirect("/signin?callbackUrl=/orders");
  }

  const orders = await client
    .withConfig({ useCdn: false })
    .fetch(ORDERS_QUERY_BY_USER, {
      userId: session.user.id,
    });

  return <OrdersPageClient orders={orders} />;
}
