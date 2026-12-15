const words = ["FIND", "VISIT", "MEET", "MAKE", "TEAM UP"];

export default function Ribbon() {
  return (
    <div className="artist-ribbon" aria-hidden="true">
      <span>{[...words, ...words].join(" \u00a0 / \u00a0 ")}</span>
    </div>
  );
}
