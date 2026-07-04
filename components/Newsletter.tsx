import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Newsletter() {
  return (
    <section className="bg-pink-500 py-20 text-white">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <Mail className="mx-auto mb-6" size={40} />

        <h2 className="text-4xl font-bold">Stay in the Loop</h2>

        <p className="mt-4 text-pink-100">
          Get notified about new arrivals, flash sales and exclusive offers.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Input
            placeholder="Enter your email"
            className="bg-white text-black"
          />

          <Button className="rounded-full bg-black px-8 hover:bg-gray-900">
            Subscribe
          </Button>
        </div>
      </div>
    </section>
  );
}
