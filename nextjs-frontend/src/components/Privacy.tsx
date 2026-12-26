import { TypographH1 } from "@/components/ui/advanced/typography";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { CardContent } from "@/components/ui/card";

export default function Privacy() {
  return (
    <>
      <div className="tc-copy">
        <p className="tc-location">
          <ShieldCheck size={18} /> Artist Club
        </p>
        <TypographH1>
          Privacy policy<span>.</span>
        </TypographH1>
        <p>
          Here’s what happens to your information when you browse the directory, save an artist or
          send us a message.
        </p>
        <Link href="/contact">
          Ask a privacy question <ArrowRight size={18} />
        </Link>
      </div>
      <CardContent variant="brand" role="region" aria-labelledby="policy-title">
        <h2 className="brand-card__caption" id="policy-title">
          Privacy policy
        </h2>
        <article className="tc-policy">
          <h3>Searches and saved artists</h3>
          <p>
            The directory uses Google Maps to show nearby artists. When you search the map, your
            browser sends the postcode to Google to find its location. Category and artist name
            searches run on your device.
          </p>
          <p>
            When you bookmark an artist, we store their directory ID in your browser’s local
            storage. Remove a bookmark by selecting it again, or clear this site’s data to remove
            all saved artists.
          </p>
          <h3>Messages to Artist Club</h3>
          <p>
            We use your name, email address, enquiry type and message to handle your request and
            reply to you. Our contact form uses Cloudflare Turnstile to check for spam. Please leave
            out payment details and other sensitive information.
          </p>
          <h3 id="cookies">Analytics and cookies</h3>
          <p>
            We save your choice and the date in this browser’s local storage for 180 days, whether
            you accept or reject analytics. If storage is blocked, we may ask again when you reload.
          </p>
          <p>
            We load Google Tag Manager for analytics only after you accept. Google may receive
            information about the pages you visit and use cookies to recognise repeat visits. You
            can use the directory without analytics.
          </p>
          <p>
            To withdraw consent, open Cookie settings and select Reject analytics. This reloads the
            page to stop analytics, so save any unfinished form first.
          </p>
          <h3>Visiting an artist’s website</h3>
          <p>
            Each artist runs their own website. Check their privacy policy before sharing details
            about your enquiry.
          </p>
          <h3>Your information</h3>
          <p>
            <Link href="/contact">Contact us</Link> to ask for a copy of your information, request a
            correction or raise a concern. You can also{" "}
            <a href="https://ico.org.uk/make-a-complaint/">
              make a complaint to the Information Commissioner’s Office
            </a>
            .
          </p>
        </article>
      </CardContent>
    </>
  );
}
