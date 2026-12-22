import { readFile } from "node:fs/promises";
import { join } from "node:path";

export type Member = {
  id: string;
  name: string;
  category: string;
  categories: string[];
  description: string;
  website?: string;
  lat: number;
  lng: number;
};

export async function readMembers(root = process.cwd()): Promise<Member[]> {
  const file = join(root, "runtime-data", "member.json");
  const rows: unknown = JSON.parse(await readFile(file, "utf8"));
  if (!Array.isArray(rows)) throw new Error("Expected a member array");
  const seen = new Set<string>();
  return rows.map((row, index) => {
    const { id, name, category, categories = [], description = "", website, lat, lng } = row ?? {};
    if (![id, name, category].every(s => typeof s === "string" && s.trim()) ||
        id.includes("|") || seen.has(id) ||
        !Array.isArray(categories) || !categories.every((s: unknown) => typeof s === "string") ||
        typeof description !== "string" ||
        (website != null && website !== "" && (typeof website !== "string" || !URL.canParse(website) || !/^https?:\/\//i.test(website))) ||
        !Number.isFinite(lat) || Math.abs(lat) > 90 ||
        !Number.isFinite(lng) || Math.abs(lng) > 180) {
      throw new Error("Invalid or duplicate member at index " + index);
    }
    seen.add(id);
    return { id, name, category, categories, description, lat, lng, ...(website ? { website } : {}) };
  });
}
