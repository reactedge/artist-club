import { pageMetadata } from "@/lib/page-metadata";
import Contact from "@/components/Contact";
import InfoPage from "@/app/directory/components/InfoPage";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact us about a Poole business listing",
  description:
    "Contact Trader Club to list your business in the Poole directory, correct a phone number or ask a question about a listing.",
});

export default function ContactPage() {
  return (
    <InfoPage>
      <Contact />
    </InfoPage>
  );
}
