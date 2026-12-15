import { pageMetadata } from "@/lib/page-metadata";
import Privacy from "@/components/Privacy";
import InfoPage from "@/app/directory/components/InfoPage";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy policy",
  description:
    "Learn how Trader Club handles postcode searches, saved traders and contact messages, and how to manage your analytics choices.",
});

export default function PrivacyPage() {
  return (
    <InfoPage>
      <Privacy />
    </InfoPage>
  );
}
