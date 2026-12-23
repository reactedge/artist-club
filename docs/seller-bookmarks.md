# Seller bookmarks

Artist Club stores artist IDs under `artist-club:saved` in local storage, separately from `trader-club:saved`.
The bookmark model reads and writes keys without importing the artist catalogue.
Keep IDs stable and unique across catalogue updates. IDs must not contain
`|`, which separates entries. The directory also reads older website URL
entries and converts them on the next change.

## SellerListing integration

Next.js owns storage and the Saved view. Use a SellerListing release that
supports the following window events.

| Event | Sender | CustomEvent detail |
| --- | --- | --- |
| `reactedge:request-bookmarks` | Widget on mount | None |
| `reactedge:bookmarks` | DirectoryProvider on mount, request or change | `{ sellerIds: string[] }` |
| `reactedge:bookmark-seller` | Widget when a visitor toggles Save | `{ sellerId: string }` |

An empty array enables the controls when there are no bookmarks. Once React
reads browser storage, the directory matches saved IDs against the unfiltered
API catalogue. The badge and Saved view use the same matches. Unknown IDs
are ignored and a website and ID for the same artist count once.
During an API outage the badge shows the number of distinct stored keys,
which can include stale IDs or legacy URLs. The directory blocks edits until
it can validate them again.

Opening `/#saved` reads this browser’s bookmarks. The link contains no seller
IDs. The listing stays mounted while hidden so Back to results preserves
the filter. A new finder search returns the visitor to the listing.

## Browser checks after a release

1. Filter by art form and save an artist. Check the pressed button and header count.
2. Open Saved, then use Back to results. Check that the selected art form remains.
3. Save a second artist from another art form. Reload and verify both appear in Saved.
4. Open another tab and remove one bookmark there. Check both tabs update.
5. Remove the remaining bookmark. Check the empty message and return to the directory.
6. Repeat with browser storage blocked. Check the temporary storage notice
   and confirm bookmarks disappear on reload.
