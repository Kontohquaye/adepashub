import { CreditCard } from "lucide-react";

export default function PaymentMethods() {
  return (
    <section className="rounded-3xl border p-8">
      <h2 className="text-2xl font-bold">Payment</h2>

      <div className="mt-6 rounded-2xl border border-black bg-black p-5 text-white">
        <div className="flex items-center gap-3">
          <CreditCard />

          <div>
            <p className="font-semibold">Paystack</p>

            <p className="text-sm text-gray-300">
              Secure payments via Card, Mobile Money and Bank.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
