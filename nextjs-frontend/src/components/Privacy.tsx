import { TypographH1 } from "@/components/ui/advanced/typography";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import ContentCard from "@/app/directory/components/ContentCard";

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
      <ContentCard>
        <article className="tc-policy">
          <h2>Searches and saved traders</h2>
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
          <h2>Messages to Trader Club</h2>
          <p>
            We use your name, email address, enquiry type and message to
            handle your request and reply to you. Our contact form uses
            Cloudflare Turnstile to check for spam. Please leave out payment
            details and other sensitive information.
          </p>
          <h2>Analytics and cookies</h2>
          <p>
            We store your analytics choice in this browser. If you accept
            analytics, we load Google Tag Manager to help us understand how
            people use the site. Clear this site’s data and reload the page
            to choose again.
          </p>
          <h2>Visiting a trader’s website</h2>
          <p>
            Each trader runs their own website. Check their privacy policy
            before sharing details about your project.
          </p>
          <h2>Your information</h2>
          <p>
            <Link href="/contact">Contact us</Link> to ask for a copy of
            your information, request a correction or raise a concern.
            You can also <a href="https://ico.org.uk/make-a-complaint/">make
            a complaint to the Information Commissioner’s Office</a>.
          </p>
        </article>
      </ContentCard>
    </>
  );
}
