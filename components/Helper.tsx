import React from "react";
import { Clock3 } from "lucide-react";

export function getTimeLeft(endDate?: string) {
  if (!endDate) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const difference = new Date(endDate).getTime() - new Date().getTime();

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export function FlashCountdown({ endDate }: { endDate?: string }) {
  const [mounted, setMounted] = React.useState(false);

  const [timeLeft, setTimeLeft] = React.useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  React.useEffect(() => {
    setMounted(true);
    setTimeLeft(getTimeLeft(endDate));

    const interval = window.setInterval(() => {
      setTimeLeft(getTimeLeft(endDate));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [endDate]);

  if (!mounted) {
    return (
      <div className="flex items-center gap-2">
        <Clock3 className="h-4 w-4 text-red-500" />

        <div className="flex items-center gap-1 text-xs font-bold">
          <TimeBox value={0} label="D" />
          <span>:</span>

          <TimeBox value={0} label="H" />
          <span>:</span>

          <TimeBox value={0} label="M" />
          <span>:</span>

          <TimeBox value={0} label="S" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Clock3 className="h-4 w-4 text-red-500" />

      <div className="flex items-center gap-1 text-xs font-bold">
        <TimeBox value={timeLeft.days} label="D" />
        <span>:</span>

        <TimeBox value={timeLeft.hours} label="H" />
        <span>:</span>

        <TimeBox value={timeLeft.minutes} label="M" />
        <span>:</span>

        <TimeBox value={timeLeft.seconds} label="S" />
      </div>
    </div>
  );
}

export function TimeBox({ value, label }: { value: number; label: string }) {
  return (
    <span className="rounded-md bg-gray-900 px-2 py-1 text-white">
      {String(value).padStart(2, "0")}
      <span className="ml-0.5 text-[9px] text-gray-300">{label}</span>
    </span>
  );
}

//   <section className="mx-auto max-w-7xl px-6 py-20">
//     <div className="flex min-h-80 flex-col items-center justify-center rounded-3xl border border-dashed border-red-200 bg-red-50/50 px-6 text-center">
//       <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
//         <ShoppingBag className="h-7 w-7 text-red-600" />
//       </div>

//       <h2 className="mt-5 text-2xl font-bold text-gray-900">
//         No flash deals right now
//       </h2>

//       <p className="mt-2 max-w-md text-gray-500">
//         Our flash sales move fast. Check back soon for limited-time deals
//         and special prices.
//       </p>

//       <Link
//         href="/products"
//         className="mt-6 inline-flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
//       >
//         Browse products
//         <ArrowRight className="h-4 w-4" />
//       </Link>
//     </div>
//   </section>
