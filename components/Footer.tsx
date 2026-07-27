// import Link from "next/link";
// import { MapPin, Phone, Mail } from "lucide-react";
// import {
//   SiFacebook,
//   SiInstagram,
//   SiX,
//   SiYoutube,
//   //   SiTiktok,
//   //   SiLinkedin,
// } from "react-icons/si";

// const shopLinks = ["Fashion", "Beauty", "Wigs", "Electronics", "Cars"];

// const companyLinks = ["About Us", "Careers", "Blog", "Contact"];

// const supportLinks = [
//   "Help Center",
//   "Shipping",
//   "Returns",
//   "FAQs",
//   "Privacy Policy",
// ];

// export default function Footer() {
//   return (
//     <footer className="border-t bg-slate-950 text-gray-300">
//       <div className="mx-auto max-w-7xl px-6 py-16">
//         <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
//           {/* Brand */}
//           <div className="lg:col-span-2">
//             <h2 className="text-3xl font-bold text-white">
//               Adepa's<span className="text-pink-500">Hub</span>
//             </h2>

//             <p className="mt-4 max-w-sm leading-7 text-gray-400">
//               Your one-stop marketplace for fashion, beauty, wigs, electronics,
//               cars, and everything in between.
//             </p>

//             <div className="mt-6 space-y-3 text-sm">
//               <div className="flex items-center gap-3">
//                 <MapPin className="h-4 w-4 text-pink-500" />
//                 <span>Accra, Ghana</span>
//               </div>

//               <div className="flex items-center gap-3">
//                 <Phone className="h-4 w-4 text-pink-500" />
//                 <span>+233 XX XXX XXXX</span>
//               </div>

//               <div className="flex items-center gap-3">
//                 <Mail className="h-4 w-4 text-pink-500" />
//                 <span>support@shophub.com</span>
//               </div>
//             </div>
//           </div>

//           {/* Shop */}
//           <div>
//             <h3 className="mb-5 text-lg font-semibold text-white">Shop</h3>

//             <ul className="space-y-3">
//               {shopLinks.map((link) => (
//                 <li key={link}>
//                   <Link href="#" className="transition hover:text-pink-400">
//                     {link}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Company */}
//           <div>
//             <h3 className="mb-5 text-lg font-semibold text-white">Company</h3>

//             <ul className="space-y-3">
//               {companyLinks.map((link) => (
//                 <li key={link}>
//                   <Link href="#" className="transition hover:text-pink-400">
//                     {link}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Support */}
//           <div>
//             <h3 className="mb-5 text-lg font-semibold text-white">Support</h3>

//             <ul className="space-y-3">
//               {supportLinks.map((link) => (
//                 <li key={link}>
//                   <Link href="#" className="transition hover:text-pink-400">
//                     {link}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         {/* Divider */}
//         <div className="my-10 h-px bg-slate-800" />

//         {/* Bottom */}
//         <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
//           <p className="text-sm text-gray-500">
//             &copy; {new Date().getFullYear()} Adepa'sHub. All rights reserved.
//           </p>

//           <div className="flex gap-4">
//             <Link
//               href="#"
//               className="rounded-full bg-slate-900 p-3 transition hover:bg-pink-500 hover:text-white"
//             >
//               <SiFacebook size={18} />
//             </Link>

//             <Link
//               href="#"
//               className="rounded-full bg-slate-900 p-3 transition hover:bg-pink-500 hover:text-white"
//             >
//               <SiInstagram size={18} />
//             </Link>

//             <Link
//               href="#"
//               className="rounded-full bg-slate-900 p-3 transition hover:bg-pink-500 hover:text-white"
//             >
//               <SiX size={18} />
//             </Link>

//             <Link
//               href="#"
//               className="rounded-full bg-slate-900 p-3 transition hover:bg-pink-500 hover:text-white"
//             >
//               <SiYoutube size={18} />
//             </Link>
//           </div>
//         </div>
//         <p className="text-center">
//           credit: <Link href={"#"}>@KT</Link>
//         </p>
//       </div>
//     </footer>
//   );
// }

// components/Footer.tsx

import { client } from "@/sanity/lib/client";
import { SITE_SETTINGS_QUERY } from "@/sanity/lib/queries/siteSettingsQueries";

import FooterClient from "./FooterClient";

export default async function Footer() {
  const settings = await client.fetch(SITE_SETTINGS_QUERY);

  return <FooterClient settings={settings} />;
}
