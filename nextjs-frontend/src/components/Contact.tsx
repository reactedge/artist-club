import { TypographH1 } from "@/components/ui/advanced/typography";
import ContactForm from "./ContactForm";
import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import ContentCard from "@/app/directory/components/ContentCard";

export default function Contact() {
  return (
    <>
      <div className="tc-copy tc-contact-copy">
        <p className="tc-location"><MapPin size={18} /> Poole, Dorset</p>
        <TypographH1>Contact us<span>.</span></TypographH1>
        <p>
          Want to list your business or spotted an out-of-date phone number?
          Send the Trader Club team a message.
        </p>
        <p>
          For a quote or a booking, visit the trader’s website and contact
          them directly.
        </p>
        <Link href="/#trades">Browse trades <ArrowRight size={18} /></Link>
      </div>
      <ContentCard>
        <ContactForm />
        <p className="tc-note">
          Read our <Link href="/privacy">privacy policy</Link> to see how we
          handle your message.
        </p>
      </ContentCard>
    </>
  );
}
