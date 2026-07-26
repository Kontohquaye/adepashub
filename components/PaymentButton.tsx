"use client";

import { Lock } from "lucide-react";

export default function PaymentButton() {
  const handlePayment = async () => {
    // Paystack initialization goes here
    console.log("Initialize Paystack");
  };

  return (
    <button
      onClick={handlePayment}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-black px-6 py-4 font-semibold text-white transition hover:bg-neutral-800"
    >
      <Lock size={18} />
      Continue to Payment
    </button>
  );
}
