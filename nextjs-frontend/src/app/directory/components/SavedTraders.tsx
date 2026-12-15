import { BookmarkMinus } from "lucide-react";
import { useDirectory } from "../context/DirectoryProvider";
import type { demoSellers } from "../data/listings";

type CardProps = {
  seller: (typeof demoSellers)[number];
  onRemove: (id: string) => void;
};

function SavedTraderCard({ seller, onRemove }: CardProps) {
  return (
    <article>
      <strong>{seller.category}</strong>
      <h3>{seller.name}</h3>
      <p>{seller.description}</p>
      <button
        aria-label={`Remove ${seller.name} from saved traders`}
        onClick={() => onRemove(seller.id)}
      >
        <BookmarkMinus size={18} aria-hidden /> Remove
      </button>
      {seller.website && /^https?:\/\//i.test(seller.website) && (
        <a href={seller.website} target="_blank" rel="noopener noreferrer">
          Visit {seller.name}
        </a>
      )}
    </article>
  );
}

export default function SavedTraders() {
  const { saved, showSaved, removeBookmark } = useDirectory();
  return (
    <section className="tc-saved" aria-labelledby="saved-title">
      <div className="tc-heading">
        <h2 id="saved-title">Saved traders</h2>
        <button onClick={() => showSaved(false)}>Back to results</button>
      </div>
      <p role="status">
        {saved.length
          ? `${saved.length} ${saved.length === 1 ? "trader" : "traders"} saved in this browser.`
          : "No saved traders yet. Select Save on a trader to add them here."}
      </p>
      <div className="tc-cards">
        {saved.map(seller => (
          <SavedTraderCard key={seller.id} seller={seller} onRemove={removeBookmark} />
        ))}
      </div>
    </section>
  );
}
