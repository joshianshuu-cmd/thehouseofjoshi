import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Gamepad2, Layers, Lightbulb, Palette, Shield, ShoppingBag, Sparkles, Vault, X } from "lucide-react";
import logo from "@/assets/joshi-logo.png";

type AppItem = { name: string; description: string; href: string; external?: boolean };

const PATHWAYS: { title: string; description: string; icon: typeof Layers; apps: AppItem[] }[] = [
  {
    title: "Trade & Collect", description: "Move across chains and discover digital collections.", icon: Layers,
    apps: [
      { name: "HOJ Swap", description: "Swap and bridge from one portal.", href: "/swap" },
      { name: "Aura", description: "Explore and trade digital collectibles.", href: "https://aura.thehouseofjoshi.com/", external: true },
      { name: "NFT Launchpad", description: "Discover official collection launches.", href: "/nft-launchpad" },
    ],
  },
  {
    title: "Create & Mint", description: "Bring ideas and creative work into the House.", icon: Palette,
    apps: [
      { name: "Itty Bitty", description: "Dress up a pencil and share your creation.", href: "https://ittybitty.thehouseofjoshi.com/", external: true },
      { name: "Dreamweaver", description: "Create and mint imaginative work.", href: "/dreamweaver" },
      { name: "Kingdom Within", description: "Explore scripture through generative geometry.", href: "https://kingdomwithin.thehouseofjoshi.com/", external: true },
      { name: "Crucible", description: "Ideas grow in the open.", href: "https://crucible.thehouseofjoshi.com/", external: true },
    ],
  },
  {
    title: "Preserve & Govern", description: "Care for what matters and shape what comes next.", icon: Shield,
    apps: [
      { name: "Legacy Vault", description: "Preserve digital heritage for the future.", href: "https://www.legacyvault.thehouseofjoshi.com/", external: true },
      { name: "Treasury", description: "Explore governance and treasury operations.", href: "/treasury" },
      { name: "Kids Portal", description: "Learn Web3 in a welcoming space.", href: "/kids" },
      { name: "Merch Store", description: "Wear House of Joshi designs.", href: "/merch" },
    ],
  },
];

const APP_DRAWER: (AppItem & { icon: typeof Layers; soon?: boolean })[] = [
  { name: "Arcade", description: "Play games from across the House.", href: "https://arcade.thehouseofjoshi.com/", external: true, icon: Gamepad2 },
  { name: "Kaboom", description: "Explore the Kaboom realm.", href: "https://kaboom.thehouseofjoshi.com/", external: true, icon: Sparkles },
  { name: "Joshi Astrals", description: "Explore the Joshi Astrals collection.", href: "https://joshiastrals.thehouseofjoshi.com/", external: true, icon: Sparkles },
  { name: "Staking", description: "Explore staking information.", href: "/staking", icon: Shield },
  { name: "Origin of Evo", description: "Coming soon.", href: "#", icon: Sparkles, soon: true },
];

function AppLink({ app, onClick, className = "" }: { app: AppItem; onClick?: () => void; className?: string }) {
  if (app.external) return <a href={app.href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className}>{app.name}<ArrowUpRight size={12} aria-hidden="true" /></a>;
  return <a href={app.href} onClick={onClick} className={className}>{app.name}</a>;
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpenPath(null); setDrawerOpen(false); }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "py-2" : "py-4"}`}>
        <div className="mx-auto max-w-7xl px-3 sm:px-6">
          <div className="relative flex items-center justify-between gap-4 rounded-2xl border border-primary/25 px-3 sm:px-5 py-2.5 backdrop-blur-xl bg-black/75 shadow-[0_12px_40px_rgba(0,0,0,0.25)]">
            <Link to="/" className="flex items-center gap-2.5 shrink-0" onClick={() => setOpenPath(null)}>
              <img src={logo} alt="House of Joshi" width={40} height={40} className="h-9 w-9 sm:h-10 sm:w-10 object-contain" />
              <span className="hidden sm:block leading-tight">
                <span className="block font-display text-[13px] tracking-[0.18em] gold-text">HOUSE OF JOSHI</span>
                <span className="block text-[9px] tracking-[0.32em] text-muted-foreground">SOVEREIGN WEB3</span>
              </span>
            </Link>

            <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
              {PATHWAYS.map(group => {
                const Icon = group.icon;
                const expanded = openPath === group.title;
                return (
                  <div key={group.title} className="relative">
                    <button type="button" aria-expanded={expanded} onClick={() => setOpenPath(expanded ? null : group.title)}
                      className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${expanded ? "text-primary bg-primary/10" : "text-white/80 hover:text-primary hover:bg-white/5"}`}>
                      <Icon size={15} />{group.title}<ChevronDown size={13} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
                    </button>
                    {expanded && <div className="absolute left-0 top-full mt-3 w-80 rounded-2xl border border-primary/25 bg-[#0b0a08]/95 p-3 shadow-2xl backdrop-blur-xl">
                      <p className="px-3 py-2 text-xs text-muted-foreground">{group.description}</p>
                      {group.apps.map(app => <AppLink key={app.name} app={app} onClick={() => setOpenPath(null)} className="flex items-center justify-between rounded-xl px-3 py-3 text-sm text-white/90 hover:bg-primary/10 hover:text-primary" />)}
                    </div>}
                  </div>
                );
              })}
            </nav>

            <button type="button" aria-label="Open app drawer" aria-expanded={drawerOpen} onClick={() => { setDrawerOpen(true); setOpenPath(null); }}
              className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 text-primary transition hover:bg-primary/10" title="All apps">
              <span aria-hidden="true" className="grid grid-cols-3 gap-[3px]">{Array.from({ length: 9 }, (_, i) => <span key={i} className="h-[4px] w-[4px] rounded-full bg-current" />)}</span>
            </button>
          </div>
        </div>
      </header>

      {openPath && <button aria-label="Close navigation menu" className="fixed inset-0 z-40 cursor-default bg-transparent" onClick={() => setOpenPath(null)} />}

      {drawerOpen && <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm" onMouseDown={event => { if (event.target === event.currentTarget) setDrawerOpen(false); }}>
        <section role="dialog" aria-modal="true" aria-labelledby="app-drawer-title" className="absolute right-0 top-0 h-full w-full max-w-3xl overflow-y-auto border-l border-primary/20 bg-[#090909] px-5 pb-10 pt-6 sm:px-8">
          <div className="mb-8 flex items-start justify-between gap-4">
            <div><p className="text-[10px] tracking-[0.3em] text-primary">THE HOUSE OF JOSHI</p><h2 id="app-drawer-title" className="mt-2 font-display text-3xl sm:text-4xl">All realms</h2><p className="mt-2 text-sm text-muted-foreground">Choose where you want to begin.</p></div>
            <button type="button" aria-label="Close app drawer" onClick={() => setDrawerOpen(false)} className="rounded-xl border border-white/10 p-2 text-white/75 hover:text-primary"><X size={20} /></button>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {PATHWAYS.map(group => <div key={group.title}>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary"><group.icon size={16} />{group.title}</h3>
              <div className="space-y-2">{group.apps.map(app => <div key={app.name} className="rounded-xl border border-white/10 p-3 hover:border-primary/30">
                <AppLink app={app} onClick={() => setDrawerOpen(false)} className="flex items-center justify-between text-sm font-medium text-white/90 hover:text-primary" />
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{app.description}</p>
              </div>)}</div>
            </div>)}
            <div className="sm:col-span-2">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary"><span aria-hidden="true" className="grid grid-cols-3 gap-[2px]">{Array.from({ length: 9 }, (_, i) => <span key={i} className="h-[3px] w-[3px] rounded-full bg-current" />)}</span>More from the House</h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {APP_DRAWER.map(app => {
                  const Icon = app.icon;
                  return <div key={app.name} className={`rounded-xl border border-white/10 p-4 ${app.soon ? "opacity-55" : "hover:border-primary/30"}`}>
                    <div className="flex items-center gap-2 text-sm font-medium"><Icon size={15} className="text-primary" />{app.name}</div>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{app.description}</p>
                    {!app.soon && <AppLink app={app} onClick={() => setDrawerOpen(false)} className="mt-3 inline-flex items-center gap-1 text-[11px] tracking-wide text-primary">Open<ArrowUpRight size={11} /></AppLink>}
                  </div>;
                })}
              </div>
            </div>
          </div>
          <div className="mt-8 border-t border-white/10 pt-5"><Link to="/ecosystem" onClick={() => setDrawerOpen(false)} className="text-sm text-primary hover:text-white">Explore the full ecosystem →</Link></div>
        </section>
      </div>}

    </>
  );
}
