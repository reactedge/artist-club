import { TypographH1 } from "@/components/ui/advanced/typography";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { CardContent } from "@/components/ui/card";

export default function Privacy() {
  return (
    <>
      <div className="tc-copy">
        <p className="tc-location"><ShieldCheck size={18} /> Trader Club</p>
        <TypographH1>Privacy policy<span>.</span></TypographH1>
        <p>
          Here’s what happens to your information when you browse the
          directory, save a trader or send us a message.
        </p>
        <Link href="/contact">Ask a privacy question <ArrowRight size={18} /></Link>
      </div>
      <CardContent variant="brand" role="region" aria-labelledby="policy-title">
        <h2 className="brand-card__caption" id="policy-title">Privacy policy</h2>
        <article className="tc-policy">
          <h3>Searches and saved traders</h3>
          <p>
            The directory uses Google Maps to show nearby traders. When you
            search the map, your browser sends the postcode to Google to
            find its location. Trade and business name searches run on
            your device.
          </p>
          <p>
            When you
            bookmark a trader, we store their directory ID in your browser’s
            local storage. Remove a bookmark by selecting it again, or clear
            this site’s data to remove all saved traders.
          </p>
          <h3>Messages to Trader Club</h3>
          <p>
            We use your name, email address, enquiry type and message to
            handle your request and reply to you. Our contact form uses
            Cloudflare Turnstile to check for spam. Please leave out payment
            details and other sensitive information.
          </p>
          <h3>Analytics and cookies</h3>
          <p>
            We store your analytics choice in this browser. If you accept
            analytics, we load Google Tag Manager to help us understand how
            people use the site. Clear this site’s data and reload the page
            to choose again.
          </p>
          <h3>Visiting a trader’s website</h3>
          <p>
            Each trader runs their own website. Check their privacy policy
            before sharing details about your project.
          </p>
          <h3>Your information</h3>
          <p>
            <Link href="/contact">Contact us</Link> to ask for a copy of
            your information, request a correction or raise a concern.
            You can also <a href="https://ico.org.uk/make-a-complaint/">make
            a complaint to the Information Commissioner’s Office</a>.
          </p>
        </article>
      </CardContent>
    </>
  );
}
