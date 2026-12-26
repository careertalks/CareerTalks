// Link-preview settings for pages that don't have their own picture: the page's own title, text and address,
// with the site's share picture. X reads these when a page has no twitter tags of its own.
export function shareCard(path: string, title: string, description: string) {
  return {
    type: "website" as const,
    siteName: "CareerTalks",
    url: path,
    title: `${title} | CareerTalks`,
    description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "CareerTalks: find the work that fits you, then get ready for it",
      },
    ],
  };
}
