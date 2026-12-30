import { createRoot, hydrateRoot } from "react-dom/client";
import { SiteApp } from "./components/sites/SiteApp";
import { getRouter } from "./router";
import "./styles.css";

const router = getRouter();

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

async function mount() {
  const element = document.getElementById("root");
  if (!element) return;
  const app = <SiteApp router={router} />;
  if (element.dataset.prerendered === "true") {
    // Use the server route boundary layout while hydrating the static HTML.
    router.ssr = { manifest: undefined };
    await router.load();
    hydrateRoot(element, app);
  } else {
    createRoot(element).render(app);
  }
}

void mount();
