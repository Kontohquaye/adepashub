"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";

import type { SiteSettings } from "@/lib/types/siteSettings";

interface Props {
  settings: SiteSettings;
}

const shopLinks = [
  { name: "Shop", href: "/shop" },
  { name: "New Arrivals", href: "#" },
  { name: "Flash Sale", href: "#" },
  { name: "Featured", href: "#" },
];

const companyLinks = [
  { name: "About", href: "/about" },
  { name: "Feed", href: "/feed" },
  { name: "Contact", href: "/contact" },
  { name: "Careers", href: "#" },
];

const supportLinks = [
  { name: "FAQ", href: "/faq" },
  { name: "Shipping", href: "#" },
  { name: "Returns", href: "#" },
  { name: "Privacy Policy", href: "#" },
];

export default function FooterClient({ settings }: Props) {
  return (
    <footer className="border-t bg-slate-950 text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/">
              <h2 className="text-3xl font-bold text-white">
                {settings.siteName?.split("'")[0] ?? "Adepa"}
                <span className="text-pink-500">'sHub</span>
              </h2>
            </Link>

            <p className="mt-4 max-w-sm leading-7 text-gray-400">
              {settings.tagline ??
                "Discover premium fashion, beauty, wigs, electronics and everyday essentials—all carefully curated to bring quality, affordability and convenience to your doorstep."}
            </p>

            <div className="mt-6 space-y-3 text-sm">
              {(settings.address ?? "Accra, Ghana") && (
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-pink-500" />
                  <span>{settings.address ?? "Accra, Ghana"}</span>
                </div>
              )}

              {(settings.phone ?? "+233 XX XXX XXXX") && (
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-pink-500" />

                  <a
                    href={`tel:${settings.phone ?? "+233 XX XXX XXXX"}`}
                    className="transition hover:text-pink-400"
                  >
                    {settings.phone ?? "+233 XX XXX XXXX"}
                  </a>
                </div>
              )}

              {(settings.email ?? "support@adepashub.com") && (
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-pink-500" />

                  <a
                    href={`mailto:${settings.email ?? "support@adepashub.com"}`}
                    className="transition hover:text-pink-400"
                  >
                    {settings.email ?? "support@adepashub.com"}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">Shop</h3>

            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="transition hover:text-pink-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">Company</h3>

            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="transition hover:text-pink-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">Support</h3>

            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="transition hover:text-pink-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-slate-800" />

        {/* Bottom */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} {settings.siteName ?? "Adepa'sHub"}.{" "}
            {settings.copyright ?? "All rights reserved."}
          </p>

          <div className="flex gap-4">
            {settings.facebook && (
              <Link
                href={settings.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-slate-900 p-3 transition hover:bg-pink-500 hover:text-white"
              >
                <SiFacebook size={18} />
              </Link>
            )}

            {settings.instagram && (
              <Link
                href={settings.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-slate-900 p-3 transition hover:bg-pink-500 hover:text-white"
              >
                <SiInstagram size={18} />
              </Link>
            )}

            {settings.twitter && (
              <Link
                href={settings.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-slate-900 p-3 transition hover:bg-pink-500 hover:text-white"
              >
                <SiX size={18} />
              </Link>
            )}

            {settings.youtube && (
              <Link
                href={settings.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-slate-900 p-3 transition hover:bg-pink-500 hover:text-white"
              >
                <SiYoutube size={18} />
              </Link>
            )}
          </div>
        </div>

        {/* Developer Note */}
        <div className="mt-8 border-t border-slate-800 pt-6 text-center text-sm text-gray-500">
          {settings.footerNote ? (
            <p>{settings.footerNote}</p>
          ) : (
            <p>
              Credit
              <Link
                href="https://github.com/kontohquaye"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-pink-400 transition hover:text-pink-300"
              >
                KT
              </Link>
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
