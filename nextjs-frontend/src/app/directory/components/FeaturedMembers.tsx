"use client";

import { ArrowUpRight, Bookmark } from "lucide-react";
import { toggleBookmark } from "../integrations/directoryEvents";
import { useDirectory } from "../context/DirectoryProvider";

export default function FeaturedMembers() {
  const { artists, saved, savedOnly, bookmarksReady } = useDirectory();
  const members = artists?.filter(seller => seller.featured);
  if (savedOnly || !members?.length) return null;

  return (
    <section className="tc-featured artist-featured" aria-labelledby="featured-title">
      <h2 id="featured-title">Featured artists</h2>
      <div className="tc-cards">
        {members.map(seller => {
          const bookmarked = saved.some(item => item.id === seller.id);
          return (
            <article key={seller.id}>
              <strong>{seller.category}</strong>
              <h3>{seller.name}</h3>
              <p>{seller.description}</p>
              <div className="tc-member-actions">
                <button
                  aria-label={`Save ${seller.name}`}
                  aria-pressed={bookmarked}
                  disabled={!bookmarksReady}
                  onClick={() => toggleBookmark(seller.id)}
                >
                  <Bookmark size={18} fill={bookmarked ? "currentColor" : "none"} aria-hidden />
                  {bookmarked ? "Saved" : "Save"}
                </button>
                {seller.website && /^https?:\/\//i.test(seller.website) && (
                  <a href={seller.website} target="_blank" rel="noopener noreferrer"
                    aria-label={`Website for ${seller.name}`}>
                    Website <ArrowUpRight size={16} aria-hidden />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
