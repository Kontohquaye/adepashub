import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { client } from "@/sanity/lib/client";
import { ORDER_BY_ID_QUERY } from "@/sanity/lib/queries/orderQueries";
import OrderDetailsClient from "@/components/OrderDetailsClient";

interface OrderDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function OrderDetailsPage({
  params,
}: OrderDetailsPageProps) {
  const session = await auth();

  // User must be signed in
  console.log(session);
  if (!session?.user?.id) {
    redirect("/signin");
  }

  const { id } = await params;
  console.log(id);

  // Fetch order using Sanity document _id
  const order = await client
    .withConfig({ useCdn: false })
    .fetch(ORDER_BY_ID_QUERY, {
      id,
    });

  // Order doesn't exist
  //   console.log(order);
  //   if (!order) {
  //     notFound();
  //   }

  // Make sure this order belongs to the signed-in user
  //   if (order.user?._id !== session.user.id) {
  //     notFound();
  //   }

  return <OrderDetailsClient order={order} />;
}
