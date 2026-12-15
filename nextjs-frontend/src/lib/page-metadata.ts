import type { Metadata } from "next";

export const siteName = "Artist Club";

type PageDetails = {
  title: string;
  description: string;
  path: string;
};

export function pageMetadata({ title, description, path }: PageDetails): Metadata {
  const fullTitle = `${title} | ${siteName}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName,
      title: fullTitle,
      description,
      url: path,
    },
  };
}
