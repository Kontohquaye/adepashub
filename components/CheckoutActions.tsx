"use client";

export default function CheckoutActions() {
  return (
    <div className="mt-8 flex justify-end">
      <button
        type="submit"
        className="rounded-xl bg-black px-8 py-4 font-semibold text-white transition hover:bg-neutral-800"
      >
        Continue to Review
      </button>
    </div>
  );
}
