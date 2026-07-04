import { BadgePercent, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FlashSale() {
  return (
    <section className="bg-rose-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 flex items-center gap-3">
          <BadgePercent className="h-7 w-7 text-rose-500" />
          <div>
            <h2 className="text-3xl font-bold">Flash Sale</h2>
            <p className="text-gray-600">
              Limited-time deals you don't want to miss.
            </p>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <span className="rounded-full bg-rose-100 px-3 py-1 text-sm font-medium text-rose-600">
                Up to 50% OFF
              </span>

              <h3 className="mt-4 text-4xl font-bold">
                Beauty & Fashion Deals
              </h3>

              <div className="mt-5 flex items-center gap-2 text-rose-500">
                <Clock3 size={18} />
                Ends in 08 : 24 : 12
              </div>
            </div>

            <Button className="rounded-full bg-rose-500 hover:bg-rose-600">
              Shop Sale
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
