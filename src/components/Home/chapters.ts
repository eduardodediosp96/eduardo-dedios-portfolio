export const chapters = [
  'home',
  'experience',
  'shopify',
  'product',
  'accessibility',
  'contact',
] as const;
export type Chapter = (typeof chapters)[number];
export const chapterUrl = (id: Chapter) =>
  id === 'home' ? '/' : '/?chapter=' + id;
export function currentChapter(search: string) {
  const value = new URLSearchParams(search).get('chapter');
  return chapters.find((id) => id === value) ?? 'home';
}
