import { createMemoryHistory } from "@tanstack/react-router";
import { renderToString } from "react-dom/server";
import { SiteApp } from "./components/sites/SiteApp";
import { getPageMetadata } from "./lib/page-metadata";
import { getRouter } from "./router";

export function getStaticPaths() {
  return Object.keys(getRouter(createMemoryHistory()).routesByPath);
}

export async function renderPage(pathname: string) {
  const router = getRouter(createMemoryHistory({ initialEntries: [pathname] }));
  await router.load();
  const metadata = getPageMetadata(router.state.matches);
  if (!metadata || router.state.matches.some(match => match.status !== "success" || match.globalNotFound)) {
    throw new Error(`Cannot render ${pathname}: expected a successful route with a title, description, and canonical URL.`);
  }
  return { body: renderToString(<SiteApp router={router} />), metadata };
}
