"use client";

import { MapPin, Phone, Mail } from "lucide-react";

import ContactForm from "./ContactForm";

import type { Contact } from "@/lib/types/contact";
import Navbar from "../Navbar";

interface Props {
  contact: Contact;
}

export default function ContactPageClient({ contact }: Props) {
  return (
    <div>
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-12">
        <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-500">
          Contact
        </span>

        <h1 className="mt-3 text-4xl font-bold">Get in Touch</h1>

        <p className="mt-2 max-w-2xl text-gray-500">
          Have a question, feedback, or need assistance? We'd love to hear from
          you.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[360px_1fr]">
          {contact && (
            <aside className="rounded-3xl border bg-white p-8">
              <h2 className="text-2xl font-bold">Contact Details</h2>

              <div className="mt-8 space-y-6">
                <div className="flex gap-4">
                  <MapPin className="mt-1 text-pink-500" />
                  <div>
                    <h3 className="font-semibold">Address</h3>
                    <p className="text-gray-500">{contact.address}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="mt-1 text-pink-500" />
                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <p className="text-gray-500">{contact.phone}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Mail className="mt-1 text-pink-500" />
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p className="text-gray-500">{contact.email}</p>
                  </div>
                </div>
              </div>
            </aside>
          )}

          <ContactForm />
        </div>
      </main>
    </div>
  );
}
