import { TypographH1 } from "@/components/ui/advanced/typography";
import contact from "@/app/reactedge/contracts/contactus/default.json";
import ContactForm from "@/app/reactedge/widgets/ContactForm";
import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import { CardContent } from "@/components/ui/card";

export default function Contact() {
  return (
    <>
      <div className="tc-copy tc-contact-copy">
        <p className="tc-location">
          <MapPin size={18} /> UK artist directory
        </p>
        <TypographH1>
          Contact us<span>.</span>
        </TypographH1>
        <p>
          We welcome artists and makers from across the UK. Get in touch to join Artist Club or
          update your profile.
        </p>
        <p>For commissions or studio visits, contact the artist directly through their website.</p>
        <Link href="/#artists">
          Browse artists <ArrowRight size={18} />
        </Link>
      </div>
      <CardContent variant="brand" className="tc-contact-card" role="region" aria-labelledby="contact-title">
        <h2 className="brand-card__caption" id="contact-title">{contact.data.title}</h2>
        <div className="tc-contact-body">
          <ContactForm />
          <p className="tc-note">
            Read our <Link href="/privacy">privacy policy</Link> to see how we
            handle your message.
          </p>
        </div>
      </CardContent>
    </>
  );
}
