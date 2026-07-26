"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import CheckoutActions from "./CheckoutActions";

import { useCheckoutStore, type ShippingInfo } from "@/app/store/checkoutStore";

export default function CheckoutForm() {
  const router = useRouter();

  const shipping = useCheckoutStore((state) => state.shipping);
  const setShipping = useCheckoutStore((state) => state.setShipping);

  const [form, setForm] = useState<ShippingInfo>(shipping);

  // Sync form with persisted Zustand state after hydration
  useEffect(() => {
    setForm(shipping);
  }, [shipping]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Save shipping info
    setShipping(form);

    // Navigate to review page
    router.push("/review");
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border bg-white p-8">
      <h2 className="text-2xl font-bold">Shipping Information</h2>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <input
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
          placeholder="First Name"
          required
          className="rounded-xl border p-4 outline-none focus:border-black"
        />

        <input
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
          placeholder="Last Name"
          required
          className="rounded-xl border p-4 outline-none focus:border-black"
        />

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email Address"
          required
          className="rounded-xl border p-4 outline-none focus:border-black sm:col-span-2"
        />

        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone Number"
          required
          className="rounded-xl border p-4 outline-none focus:border-black sm:col-span-2"
        />

        <input
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Street Address"
          required
          className="rounded-xl border p-4 outline-none focus:border-black sm:col-span-2"
        />

        <input
          name="city"
          value={form.city}
          onChange={handleChange}
          placeholder="City"
          required
          className="rounded-xl border p-4 outline-none focus:border-black"
        />

        <input
          name="region"
          value={form.region}
          onChange={handleChange}
          placeholder="Region"
          required
          className="rounded-xl border p-4 outline-none focus:border-black"
        />

        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          rows={4}
          placeholder="Delivery Notes (Optional)"
          className="rounded-xl border p-4 outline-none focus:border-black sm:col-span-2"
        />
      </div>

      <CheckoutActions />
    </form>
  );
}
