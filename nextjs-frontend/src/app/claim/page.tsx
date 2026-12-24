import { pageMetadata } from "@/lib/page-metadata";
import ListingEnquiry from "@/components/ListingEnquiry";

export const metadata = {
  ...pageMetadata({
    path: "/claim",
    title: "Claim my business",
    description: "Request a manual review of your claim to a business listing.",
  }),
  robots: { index: false },
};

export default async function ClaimPage({ searchParams }: PageProps<"/claim">) {
  const { artist } = await searchParams;
  return <ListingEnquiry id={artist} kind="claim" />;
}
