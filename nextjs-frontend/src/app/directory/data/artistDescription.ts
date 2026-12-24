export const verificationNotice = "Not verified";

// Only the listing adapter consumes this prefix. Keep it distinct from artist copy.
export const noticePrefix = `⚑ ${verificationNotice}\n`;

export function artistDescription(description: string, verified: boolean) {
  return verified ? description : noticePrefix + description;
}
