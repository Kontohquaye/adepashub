import {
  Shirt,
  Sparkles,
  Car,
  Smartphone,
  Sofa,
  Gem,
  Watch,
  Truck,
  ShieldCheck,
  Headset,
  BadgeCheck,
} from "lucide-react";

export const categories = [
  {
    name: "Fashion",
    icon: Shirt,
    href: "/categories/fashion",
    color: "bg-blue-50 text-blue-600",
  },
  {
    name: "Beauty",
    icon: Sparkles,
    href: "/categories/beauty",
    color: "bg-pink-50 text-pink-600",
  },
  {
    name: "Wigs",
    icon: Gem,
    href: "/categories/wigs",
    color: "bg-rose-50 text-rose-600",
  },
  {
    name: "Electronics",
    icon: Smartphone,
    href: "/categories/electronics",
    color: "bg-violet-50 text-violet-600",
  },
  {
    name: "Accessories",
    icon: Watch,
    href: "/categories/accessories",
    color: "bg-amber-50 text-amber-600",
  },
  {
    name: "Home",
    icon: Sofa,
    href: "/categories/home",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    name: "Cars",
    icon: Car,
    href: "/categories/cars",
    color: "bg-slate-100 text-slate-700",
  },
];

export const benefits = [
  {
    icon: Truck,
    title: "Fast Delivery",
    text: "Quick delivery across the country.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    text: "Safe and encrypted checkout.",
  },
  {
    icon: Headset,
    title: "24/7 Support",
    text: "We're always here to help.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Sellers",
    text: "Quality products from trusted vendors.",
  },
];

export const reviews = [
  {
    name: "Sarah K.",
    review: "Amazing quality. My order arrived earlier than expected!",
  },
  {
    name: "Michael A.",
    review: "Easy checkout and great customer support.",
  },
  {
    name: "Ama D.",
    review: "Beautiful products and excellent prices.",
  },
];
