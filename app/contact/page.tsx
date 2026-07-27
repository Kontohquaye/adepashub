import ContactPageClient from "@/components/Contact/ContactPageClient";
import { Contact } from "@/lib/types/contact";
import { sanityFetch } from "@/sanity/lib/live";
import { CONTACT_QUERY } from "@/sanity/lib/queries/contactQueries";

export default async function ContactPage() {
  const { data: contact } = await sanityFetch({
    query: CONTACT_QUERY,
  });

  return <ContactPageClient contact={contact as Contact} />;
}
