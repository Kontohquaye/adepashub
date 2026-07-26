import type { ShippingInfo } from "@/lib/types/shipping";

interface Props {
  shipping: ShippingInfo;
}

export default function ShippingDetails({ shipping }: Props) {
  return (
    <section className="rounded-3xl border bg-white p-6">
      <h2 className="text-xl font-bold">Shipping Information</h2>

      <div className="mt-6 grid gap-3 text-sm text-gray-600">
        <p>
          <span className="font-semibold text-gray-900">Name:</span>{" "}
          {shipping.firstName} {shipping.lastName}
        </p>

        <p>
          <span className="font-semibold text-gray-900">Email:</span>{" "}
          {shipping.email}
        </p>

        <p>
          <span className="font-semibold text-gray-900">Phone:</span>{" "}
          {shipping.phone}
        </p>

        <p>
          <span className="font-semibold text-gray-900">Address:</span>{" "}
          {shipping.address}
        </p>

        <p>
          <span className="font-semibold text-gray-900">City:</span>{" "}
          {shipping.city}
        </p>

        <p>
          <span className="font-semibold text-gray-900">Region:</span>{" "}
          {shipping.region}
        </p>

        {shipping.notes && (
          <p>
            <span className="font-semibold text-gray-900">Notes:</span>{" "}
            {shipping.notes}
          </p>
        )}
      </div>
    </section>
  );
}
