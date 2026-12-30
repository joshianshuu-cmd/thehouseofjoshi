import { TOKENS } from "@/lib/official-links";
import { createFileRoute, Link } from "@tanstack/react-router";
import castle from "@/assets/castle-hero.jpg";
import { Section, GoldButton } from "@/components/sites/Section";

import { ArrowLeftRight, ArrowRight, ShieldCheck, Layers, Sparkles, Vault, Palette, Coins, Gem, LockKeyhole, Network } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://thehouseofjoshi.com/" }],
    meta: [
      { title: "House of Joshi — The Sovereign Web3 Ecosystem" },
      { name: "description", content: "Trade tokens, collect NFTs, and create with the House of Joshi." },
    ],
  }),
  component: Home,
});

const CHAINS = [
  { name: "Base", color: "#0052FF", logo: "/networks/base.svg" },
  { name: "Ethereum", color: "#627EEA", logo: "/networks/ethereum.svg" },
  { name: "Polygon", color: "#8247E5", logo: "/networks/polygon.svg" },
  { name: "BNB Chain", color: "#F3BA2F", logo: "/networks/binance-smart-chain.svg" },
  { name: "Arbitrum", color: "#28A0F0", logo: "/networks/arbitrum-one.svg" },
  { name: "Optimism", color: "#FF0420", logo: "/networks/optimism.svg" },
  { name: "Avalanche", color: "#E84142", logo: "/networks/avalanche.svg" },
  { name: "Unichain", color: "#F50DB4", logo: "/networks/unichain.svg" },
  { name: "Robinhood Chain", color: "#CCFF00", logo: "/networks/robinhood.svg" },
  { name: "Cronos", color: "#002D74", logo: "/networks/cronos.svg" },
  { name: "XRP", color: "#23292F", logo: "/networks/xrp.svg" },
];

const BEGINNER_GUIDE = "https://aura.thehouseofjoshi.com/learn";

const HERO_DOORS = [
  { name: "Trade", detail: "HOJ Swap & Bridge", href: "https://swap.thehouseofjoshi.com/", icon: ArrowLeftRight },
  { name: "Collect", detail: "Mergirlz Vol. 2 & Joshi Astrals", href: "#collections", icon: Gem },
  { name: "Create", detail: "NFT Launchpad", href: "/nft-launchpad", icon: Palette },
];

const INTENT_PATHS = [
  { icon: Layers, title: "Trade & Collect", description: "Swap across networks, discover collections, and find your next favorite.", apps: [{ name: "HOJ Swap", href: "https://swap.thehouseofjoshi.com/", external: true }, { name: "Aura", href: "https://aura.thehouseofjoshi.com/", external: true }, { name: "NFT Launchpad", href: "/nft-launchpad" }] },
  { icon: Palette, title: "Create & Mint", description: "Shape an idea, make it yours, and bring it into the world.", apps: [{ name: "Itty Bitty (Coming soon)", href: "/ecosystem#itty-bitty" }, { name: "Dreamweaver", href: "/dreamweaver" }, { name: "Kingdom Within", href: "https://kingdomwithin.thehouseofjoshi.com/", external: true }, { name: "Crucible", href: "https://crucible.thehouseofjoshi.com/", external: true }] },
  { icon: Vault, title: "Preserve & Govern", description: "Protect digital heritage, learn, and take part in the House.", apps: [{ name: "Legacy Vault", href: "https://www.legacyvault.thehouseofjoshi.com/", external: true }, { name: "Treasury", href: "/treasury" }, { name: "Kids Portal", href: "/kids" }, { name: "Merch Store", href: "/merch" }] },
];

const COLLECTIONS = [
  { name: "Mergirlz Vol. 2", chain: "Polygon", image: "/collections/mergirlz-vol-2.webp", alt: "MG #77 from Mergirlz Vol. 2", href: "https://aura.thehouseofjoshi.com/collection/137/0xae3520842d5a25E6E68E07906d37A3E6c0807C51" },
  { name: "Joshi Astrals", chain: "Arc", image: "/collections/joshi-astral-44.webp", alt: "Joshi Astral #44, a lavender companion with a floral crown", href: "https://joshiastrals.thehouseofjoshi.com/" },
  { name: "Kingdom Within", chain: "Base", image: "/collections/kingdom-within.webp", alt: "Kingdom Within collection artwork", href: "https://kingdomwithin.thehouseofjoshi.com/collection" },
  { name: "Kaboom · Agent X-84", chain: "Base", image: "/collections/kaboom-agent-x84.webp", alt: "Kaboom Agent X-84 artwork", href: "https://kaboom.thehouseofjoshi.com/collection/gallery.html" },
];

function Home() {
  return (
    <>
      {/* INTENT-LED HERO */}
      <section className="relative overflow-hidden pb-16 pt-32 sm:pt-36">
        <div aria-hidden className="absolute inset-0">
          <img src={castle} alt="" width={1920} height={1280}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[42%] w-[140%] max-w-none opacity-40 select-none pointer-events-none animate-float"
            style={{
              maskImage: "radial-gradient(ellipse 70% 60% at 50% 55%, black 30%, transparent 80%)",
              WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 55%, black 30%, transparent 80%)",
            }} />
          {/* Gold aura */}
          <div className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(255,215,106,0.16), rgba(212,175,55,0.05) 40%, transparent 70%)", filter: "blur(20px)" }} />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/25 via-transparent to-[#050505]" />
        </div>
        <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
          <h1 className="font-display text-4xl leading-tight sm:text-6xl lg:text-7xl">House of Joshi</h1>
          <nav aria-label="Choose your path" className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-5">
            {HERO_DOORS.map(door => (
              <a key={door.name} href={door.href}
                className="group flex min-h-28 items-center gap-4 rounded-t-[2rem] rounded-b-xl border border-primary/40 bg-black/70 px-5 py-5 text-left transition hover:border-primary hover:bg-primary/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:min-h-56 sm:flex-col sm:justify-center sm:gap-3 sm:rounded-t-[4rem] sm:px-4 sm:text-center">
                <door.icon size={28} className="shrink-0 text-primary" aria-hidden="true" />
                <span className="flex-1 sm:flex-none">
                  <span className="block font-display text-3xl lg:text-4xl">{door.name}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{door.detail}</span>
                </span>
                <ArrowRight size={18} className="shrink-0 text-primary transition group-hover:translate-x-1" aria-hidden="true" />
              </a>
            ))}
          </nav>
          <a href={BEGINNER_GUIDE}
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/40 bg-black/70 px-5 py-2.5 text-sm text-primary hover:border-primary hover:bg-primary/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            New to Web3? Read Aura’s beginner guides <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </section>

      <Section id="collections" title="Collections" className="scroll-mt-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COLLECTIONS.map(collection => (
            <a key={collection.name} href={collection.href} target="_blank" rel="noopener noreferrer"
              className="group glass overflow-hidden rounded-2xl transition hover:border-primary/50 focus-visible:outline-primary">
              <img src={collection.image} alt={collection.alt} loading="lazy"
                className="aspect-square w-full bg-black/30 object-contain" />
              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <h3 className="font-display text-xl">{collection.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{collection.chain}</p>
                </div>
                <ArrowRight size={20} className="shrink-0 text-primary" aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>
      </Section>

      <section aria-label="Swap widget" className="relative z-10 mb-8 px-6">
        <div className="mx-auto flex w-full min-w-0 max-w-[480px] flex-col items-center gap-4 rounded-2xl border border-primary/25 text-center bg-[#090909]/70 p-5 shadow-[0_0_32px_rgba(212,175,55,0.10)] backdrop-blur-md">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
            <ArrowLeftRight size={20} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-xl text-primary">HOJ Swap &amp; Bridge</h2>
            <p className="mt-1 text-sm text-muted-foreground">Swap tokens and bridge across networks.</p>
          </div>
          <div className="swap-wrapper relative z-[1] mx-auto box-border w-full min-w-0 max-w-[480px] overflow-hidden rounded-xl">
            <iframe
              title="House of Joshi Swap & Bridge"
              src="https://swap.thehouseofjoshi.com/"
              loading="lazy"
              className="block h-[540px] w-full min-w-0 max-w-full border-0"
            />
          </div>
          <div className="mt-1">
            <GoldButton href="https://swap.thehouseofjoshi.com/" external>
              Launch Swap <ArrowRight size={16} className="ml-2" aria-hidden="true" />
            </GoldButton>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section aria-label="Swap features" className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-primary/20 bg-primary/15 sm:grid-cols-3">
          {[
            { icon: LockKeyhole, title: "Non-custodial", detail: "API-routed. No pools." },
            { icon: ShieldCheck, title: "On-chain transparency", detail: "Transactions are verifiable on-chain." },
            { icon: Network, title: "Multi-chain support", detail: "Explore 23 mainnets and 716 tokens." },
          ].map(item => <div key={item.title} className="flex items-center gap-4 bg-[#090909]/95 px-5 py-5 sm:justify-center">
            <item.icon size={19} className="shrink-0 text-primary" /><div><div className="text-sm font-medium">{item.title}</div><div className="mt-1 text-xs text-muted-foreground">{item.detail}</div></div>
          </div>)}
        </div>
      </section>

      {/* ROLE-BASED QUICK START */}
      <Section eyebrow="START WHERE YOU ARE" title={<>Your next move, <span className="gold-text">made clear</span></>} subtitle="Choose a path. You can explore the rest of the House whenever you’re ready.">
        <div className="grid gap-5 lg:grid-cols-3">
          {[
            { icon: Coins, title: "Traders & Holders", steps: ["Connect your wallet in HOJ Swap", "Swap across supported networks", "Track community burns on-chain"], href: "https://swap.thehouseofjoshi.com/", label: "Launch Swap", external: true },
            { icon: Palette, title: "Creators & Collectors", steps: ["Discover collections in Aura", "Create in Dreamweaver or Kingdom Within", "Launch a collection when you’re ready"], href: "https://aura.thehouseofjoshi.com/", label: "Explore Aura", external: true },
            { icon: Gem, title: "New to Web3", steps: ["Start with plain-English guides", "Learn at your own pace", "Explore without connecting a wallet"], href: BEGINNER_GUIDE, label: "Visit the beginner guides", external: true },
          ].map(card => <article key={card.title} className="glass rounded-2xl border border-white/10 p-7 sm:p-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/10"><card.icon size={20} className="text-primary" /></div>
            <h3 className="font-display text-2xl">{card.title}</h3>
            <ol className="mt-5 space-y-3 text-sm text-muted-foreground">{card.steps.map((step, i) => <li key={step} className="flex gap-3"><span className="text-xs text-primary">0{i + 1}</span><span>{step}</span></li>)}</ol>
            {card.external ? <a href={card.href} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm text-primary hover:text-white">{card.label}<ArrowRight size={15} /></a> : <a href={card.href} className="mt-7 inline-flex items-center gap-2 text-sm text-primary hover:text-white">{card.label}<ArrowRight size={15} /></a>}
          </article>)}
        </div>
      </Section>

      {/* CHAINS */}
      <Section eyebrow="FEATURED NETWORKS" title={<>Built across <span className="gold-text">sovereign networks</span></>}
        subtitle="A selection of networks available across House of Joshi products.">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {CHAINS.map(c => (
            <div key={c.name} className="group relative glass rounded-2xl p-6 flex flex-col items-center text-center transition-all duration-500 hover:-translate-y-1 hover:gold-glow">
              <div className="relative h-16 w-16 rounded-full flex items-center justify-center mb-4"
                style={{ background: `radial-gradient(circle, ${c.color}55, transparent 70%)` }}>
                <div className="h-14 w-14 rounded-full overflow-hidden bg-white/95 flex items-center justify-center p-2"
                  style={{ boxShadow: `0 0 24px ${c.color}66` }}>
                  <img src={c.logo} alt={`${c.name} logo`} loading="lazy" className="h-full w-full object-contain" />
                </div>
              </div>
              <div className="text-sm font-medium">{c.name}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* CINEMATIC TRAILER */}
      <Section eyebrow="THE KINGDOM" title={<>Witness the <span className="gold-text">House of Joshi</span></>}
        subtitle="A cinematic glimpse into the sovereign Web3 empire.">
        <div className="relative mx-auto max-w-5xl">
          <div className="relative glass-strong rounded-3xl overflow-hidden border border-primary/20 gold-glow">
            <video
              src="/house-of-joshi.mov"
              autoPlay muted loop playsInline preload="metadata"
              className="block w-full h-auto aspect-video object-cover"
            />
            <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-primary/15" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24" style={{ background: "linear-gradient(180deg, transparent, rgba(5,5,5,0.6))" }} />
          </div>
        </div>

      </Section>

      {/* INTENT PATHWAYS */}
      <Section eyebrow="EXPLORE BY INTENT" title={<>Find your way <span className="gold-text">into the House</span></>}
        subtitle="Three clear paths open onto a connected ecosystem. Choose one to begin; every other realm stays easy to find in the app drawer.">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {INTENT_PATHS.map(group => <article key={group.title} className="glass rounded-2xl border border-white/10 p-7 transition hover:border-primary/30 sm:p-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/10"><group.icon size={20} className="text-primary" /></div>
            <h3 className="font-display text-2xl">{group.title}</h3>
            <p className="mt-3 min-h-12 text-sm leading-relaxed text-muted-foreground">{group.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">{group.apps.map(app => <a key={app.name} href={app.href} target={app.external ? "_blank" : undefined} rel={app.external ? "noopener noreferrer" : undefined} className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 px-3 py-2 text-xs text-white/80 transition hover:border-primary/60 hover:text-primary">{app.name}{app.external && <ArrowRight size={11} />}</a>)}</div>
          </article>)}
        </div>
        <div className="mt-8 text-center"><Link to="/ecosystem" className="inline-flex items-center gap-2 text-sm text-primary hover:text-white">View every ecosystem product <ArrowRight size={15} /></Link></div>
      </Section>

      {/* TOKEN SHOWCASE */}
      <Section eyebrow="TOKEN SHOWCASE" title={<>The <span className="gold-text">sovereign assets</span></>}
        subtitle="Verified on-chain. Owned by community. Powered by the Joshi protocol.">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TOKENS.map(t => (
            <a key={t.symbol} href={t.url} target="_blank" rel="noreferrer noopener" className="group glass rounded-2xl p-6 transition-all hover:-translate-y-1 hover:gold-glow">
              <div className="h-14 w-14 rounded-full bg-gradient-to-br from-[#FFD76A] to-[#8a6f1f] flex items-center justify-center mb-4 group-hover:animate-pulse-glow">
                <Coins size={22} className="text-black" />
              </div>
              <div className="font-display text-lg">{t.name}</div>
              <div className="text-xs tracking-widest text-primary mt-1">{t.symbol}</div>
              <div className="text-xs text-muted-foreground mt-3">Network: {t.chain}</div>
              <div className="mt-4 text-[11px] tracking-widest text-muted-foreground group-hover:text-primary transition">VIEW ON EXPLORER ↗</div>
            </a>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl glass-strong p-12 sm:p-20 text-center">
          <div className="absolute -inset-1 opacity-50 pointer-events-none" style={{ background: "radial-gradient(600px 300px at 50% 0%, rgba(255,215,106,0.2), transparent)" }} />
          <div className="relative">
            <ShieldCheck className="mx-auto text-primary mb-6" />
            <h2 className="font-display text-3xl sm:text-5xl">Enter the <span className="gold-text">sovereign kingdom</span></h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Your wallet is your crown. Connect to step into the House of Joshi.</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <GoldButton variant="outline" to="/whitepaper">Read Whitepaper</GoldButton>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
