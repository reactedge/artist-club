import Link from "next/link";
import { getArtists } from "@/app/directory/data/artists";
import { CardContent } from "@/components/ui/card";
import { TypographH1 } from "@/components/ui/advanced/typography";
import InfoPage from "@/app/directory/components/InfoPage";
import ContactForm from "@/app/reactedge/widgets/ContactForm";
import "@/styles/directory/report.css";

type Props = { id: string | string[] | undefined; kind: "claim" | "report" };

export default async function ListingEnquiry({ id, kind }: Props) {
  const claim = kind === "claim";
  const artists = await getArtists().catch(() => null);
  const artist = artists?.find((item) => item.id === id);

  return (
    <InfoPage>
      <div className="tc-copy tc-report-copy">
        <TypographH1>
          {claim ? "Claim my business" : "Report an issue"}
          <span>.</span>
        </TypographH1>
        {artist ? (
          <>
            <p>
              <strong>{artist.name}</strong>
              <br />
              {artist.category}
            </p>
            <p>
              An administrator will review your {claim ? "claim" : "message"} before making any
              changes to this listing.
            </p>
          </>
        ) : (
          <p role="alert">
            {artists
              ? "We couldn’t find this listing."
              : "The directory is temporarily unavailable."}
          </p>
        )}
        <Link href="/#artists">Back to artists</Link>
      </div>
      {artist && (
        <CardContent
          variant="brand"
          className="tc-contact-card"
          role="region"
          aria-labelledby="enquiry-title"
        >
          <h2 className="brand-card__caption" id="enquiry-title">
            {claim ? "Your claim" : "Listing details"}
          </h2>
          <div className="tc-contact-body">
            <ContactForm
              key={`${kind}-${artist.id}`}
              listing={{ kind, id: artist.id, name: artist.name }}
            />
            <p className="tc-note">
              See how we handle your message in our <Link href="/privacy">privacy policy</Link>.
            </p>
          </div>
        </CardContent>
      )}
    </InfoPage>
  );
}
