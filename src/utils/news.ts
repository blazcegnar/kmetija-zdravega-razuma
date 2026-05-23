export function getNewsSlug(entryId: string): string {
  return entryId.replace(/\.md$/i, "");
}
