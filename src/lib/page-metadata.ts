type RouteHead = {
  meta?: readonly ({ title?: string; name?: string; property?: string; content?: string } | undefined)[];
  links?: readonly ({ rel?: string; href?: string } | undefined)[];
};

export function getPageMetadata(matches: readonly RouteHead[]) {
  const meta = matches.flatMap(match => match.meta ?? []).reverse();
  const links = matches.flatMap(match => match.links ?? []).reverse();
  const title = meta.find(tag => tag?.title)?.title;
  const description = meta.find(tag => tag?.name === "description")?.content;
  const canonical = links.find(link => link?.rel === "canonical")?.href;
  if (!title || !description || !canonical) return null;

  const socialTitle = meta.find(tag => tag?.property === "og:title")?.content ?? title;
  const socialDescription = meta.find(tag => tag?.property === "og:description")?.content ?? description;
  return {
    title,
    description,
    canonical,
    socialTitle,
    socialDescription,
    image: new URL("/banners/house-of-joshi-link-cover-v2.jpg", canonical).href,
  };
}
