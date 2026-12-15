// Guided tours that open inside the app (#/tour/<id>): the folder under public/ that holds each
// one's page. A tour listed here is built on public/tours/engine; see public/tours/CLAUDE.md.
export const TOURS: Record<string, string> = {
  fashi: 'fashi/',
};

// The in-app route for a tour page URL (`${BASE_URL}fashi/index.html`), or null for any other link.
export function tourRoute(url: string): string | null {
  const id = Object.keys(TOURS).find((k) => url === `${import.meta.env.BASE_URL}${TOURS[k]}index.html`);
  return id ? `/tour/${id}` : null;
}
