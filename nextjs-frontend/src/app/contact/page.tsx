import { pageMetadata } from "@/lib/page-metadata";
import Contact from "@/components/Contact";
import InfoPage from "@/app/directory/components/InfoPage";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact us about the Poole and Dorset artist directory",
  description:
    "Contact Artist Club to ask about joining the Poole and Dorset artist directory, update your profile or get help finding a local artist.",
});

export default function ContactPage() {
  return (
    <InfoPage>
      <Contact />
    </InfoPage>
  );
}
