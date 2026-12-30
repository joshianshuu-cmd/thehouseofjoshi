import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/sites/Section";
import { Sparkles, Layers, Vault, Palette, Crown, Baby, Orbit, Coins, ShoppingBag, Shirt, Lightbulb, Gamepad2 } from "lucide-react";

export const Route = createFileRoute("/ecosystem")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://thehouseofjoshi.com/ecosystem" }], meta: [{ title: "Ecosystem — House of Joshi" }, { name: "description", content: "Every pillar of the House of Joshi sovereign Web3 ecosystem." }] }),
  component: Ecosystem,
});

const ITEMS = [
  { icon: Sparkles, name: "NFT Launchpad", status: "Live", to: "https://www.nftlaunchpad.thehouseofjoshi.com/", external: true, desc: "The official portal for new Joshi NFT collections, drops and creator launches." },
  { icon: Layers, name: "Swap", status: "Live", to: "/swap", desc: "Secure multichain token swapping across the official Joshi ecosystem." },
  { icon: ShoppingBag, name: "Aura", status: "Live", to: "https://aura.thehouseofjoshi.com/", external: true, desc: "Trade and discover exclusive NFT collections across the Joshi ecosystem." },
  { icon: Orbit, name: "Kingdom Within", status: "Live", to: "https://kingdomwithin.thehouseofjoshi.com/", external: true, desc: "The Malkuta Protocol translates sacred text into verifiable frequency, color, and deterministic geometric form." },
  { icon: Vault, name: "Legacy Vault", status: "Live", to: "https://www.legacyvault.thehouseofjoshi.com/", external: true, desc: "A cinematic vault built for trust, permanence and future generations." },
  { icon: Palette, name: "Itty Bitty", status: "Coming soon", id: "itty-bitty", desc: "Customize a pencil with expressions, outfits, and accessories." },
  { icon: Palette, name: "Dreamweaver", status: "Live", to: "https://dreamweaver.thehouseofjoshi.com/", external: true, desc: "Mint the dreams as NFTs in an immersive creative atmosphere." },
  { icon: Crown, name: "Treasury / DAO", status: "Coming soon", to: "/treasury", desc: "Sovereign governance, treasury operations and on-chain proposals." },
  { icon: Baby, name: "Kids", status: "Coming soon", to: "/kids", desc: "A safe educational realm where the next generation learns Web3." },
  { icon: Shirt, name: "Merch Store", status: "Coming soon", to: "/merch", desc: "Cinematic luxury fashion for citizens of the sovereign kingdom." },
  { icon: Lightbulb, name: "Crucible — The Idea Incubator", status: "Beta", to: "https://crucible.thehouseofjoshi.com/", external: true, desc: "Ideas grow in the open." },
  { icon: Gamepad2, name: "Arcade", status: "Live", to: "https://arcade.thehouseofjoshi.com/", external: true, desc: "Play games from across the House of Joshi." },
  { icon: Gamepad2, name: "Kaboom", status: "Live", to: "https://kaboom.thehouseofjoshi.com/", external: true, desc: "Explore the $KABOOM token and Agent X-84 NFT collection." },
  { icon: Coins, name: "Staking", status: "Coming soon", to: "/staking", desc: "See what is live on Kingdom Within and what is planned for the House." },
];

function Ecosystem() {
  return (
    <>
      <PageHero eyebrow="THE ECOSYSTEM" title={<>One <span className="gold-text">sovereign empire</span>, many realms</>}
        subtitle="Every product in the House of Joshi ecosystem connects through a single sovereign identity." />
      <Section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ITEMS.map(item => {
            const content = (
              <>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                  <item.icon size={26} aria-hidden="true" />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-2xl">{item.name}</h3>
                  <span className={`rounded-full border px-2 py-0.5 text-xs ${item.status === "Live" ? "border-emerald-400/40 text-emerald-300" : item.status === "Beta" ? "border-primary/40 text-primary" : "border-white/20 text-muted-foreground"}`}>
                    {item.status}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </>
            );
            const card = "glass rounded-2xl p-8";
            const interactive = `${card} transition duration-300 hover:-translate-y-1.5 hover:gold-glow-strong`;
            if (!item.to) {
              return <article key={item.name} id={item.id} className={`${card} scroll-mt-28`}>{content}</article>;
            }
            return item.external
              ? <a key={item.name} href={item.to} target="_blank" rel="noopener noreferrer" className={interactive}>{content}</a>
              : <Link key={item.name} to={item.to} className={interactive}>{content}</Link>;
          })}
        </div>
      </Section>
    </>
  );
}
