"use client";

import { useRef, useState, useTransition } from "react";

import { submitContactMessage } from "@/app/actions/contact";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);

  const [isPending, startTransition] = useTransition();

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(formData: FormData) {
    setSuccess("");
    setError("");

    startTransition(async () => {
      const result = await submitContactMessage(formData);

      if (result.success) {
        formRef.current?.reset();
        setSuccess(result.message);
      } else {
        setError(result.message);
      }
    });
  }

  return (
    <form
      ref={formRef}
      action={handleSubmit}
      className="rounded-3xl border bg-white p-8 shadow-sm"
    >
      <h2 className="text-2xl font-bold">Send us a Message</h2>

      <p className="mt-2 text-gray-500">
        We'd love to hear from you. Fill out the form below and we'll get back
        to you as soon as possible.
      </p>

      <div className="mt-8 space-y-5">
        <input
          name="name"
          required
          placeholder="Your Name"
          className="w-full rounded-xl border border-gray-200 p-4 outline-none transition focus:border-pink-500"
        />

        <input
          name="email"
          type="email"
          required
          placeholder="Email Address"
          className="w-full rounded-xl border border-gray-200 p-4 outline-none transition focus:border-pink-500"
        />

        <input
          name="subject"
          placeholder="Subject (Optional)"
          className="w-full rounded-xl border border-gray-200 p-4 outline-none transition focus:border-pink-500"
        />

        <textarea
          rows={6}
          name="message"
          required
          placeholder="Write your message..."
          className="w-full rounded-xl border border-gray-200 p-4 outline-none transition focus:border-pink-500"
        />

        <button
          type="submit"
          disabled={isPending}
          className="h-12 w-full rounded-xl bg-black font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "Sending..." : "Send Message"}
        </button>

        {success && (
          <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-center text-sm font-medium text-green-700">
            {success}
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center text-sm font-medium text-red-700">
            {error}
          </div>
        )}
      </div>
    </form>
  );
}
