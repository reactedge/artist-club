import { TypographH1 } from "@/components/ui/advanced/typography";
import Link from "next/link";
import { notFound } from "next/navigation";
import FooterBanner from "@/app/Home/FooterBanner";
import InfoPage from "@/app/directory/components/InfoPage";
import Faq from "@/components/faq/Faq";
import { helpTopics } from "@/lib/help";
import { pageMetadata } from "@/lib/page-metadata";
import "@/styles/artist-home.css";

type HelpProps = { params: Promise<{ topic?: string[] }> };

export function generateStaticParams() {
  return helpTopics.map(({ url }) => ({ topic: url.split("/").slice(2) }));
}

async function currentTopic(params: HelpProps["params"]) {
  const { topic = [] } = await params;
  return helpTopics.find(({ url }) => url === ["/help", ...topic].join("/")) ?? notFound();
}

export async function generateMetadata({ params }: HelpProps) {
  const { id, label, url } = await currentTopic(params);
  return pageMetadata({
    title: `${label} | Help & Guide`,
    description: `Answers to common questions about ${id === "directory" ? "using the Artist Club directory" : label.toLowerCase()}.`,
    path: url,
  });
}

export default async function HelpPage({ params }: HelpProps) {
  const current = await currentTopic(params);
  return (
    <InfoPage banner={<FooterBanner />}>
      <div className="tc-copy">
        <TypographH1>Help <span>&amp;</span> Guide</TypographH1>
        <nav className="help-topics" aria-label="FAQ topics">
          {helpTopics.map(({ id, label, url }) => (
            <Link key={id} href={url} aria-current={current.id === id ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <Faq title={current.label} entityId={current.id} />
    </InfoPage>
  );
}
