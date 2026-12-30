/** Turns a tag, author or heading into the URL form used across the site. */
export function slugify(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, "-");
}
