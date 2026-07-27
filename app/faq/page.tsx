import FAQPageClient from "@/components/FAQ/FaqPageClient";
import { FAQ } from "@/lib/types/faq";
import { sanityFetch } from "@/sanity/lib/live";
import { FAQ_QUERY } from "@/sanity/lib/queries/faqQueries";

export default async function FAQPage() {
  const { data: faqs } = await sanityFetch({
    query: FAQ_QUERY,
  });

  return <FAQPageClient faqs={faqs as FAQ[]} />;
}
