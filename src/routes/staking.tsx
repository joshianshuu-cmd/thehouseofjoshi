import { createFileRoute } from "@tanstack/react-router";
import { GoldButton, PageHero, Section } from "@/components/sites/Section";

const MALKUTA_STAKING_URL = "https://kingdomwithin.thehouseofjoshi.com/staking";
const MALKUTA_STAKING_CONTRACT = "https://basescan.org/address/0x210ee4eeD13bAFfdA5B9bddCbAE1Cc7f6440c106";

export const Route = createFileRoute("/staking")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://thehouseofjoshi.com/staking" }],
    meta: [
      { title: "Staking — House of Joshi" },
      { name: "description", content: "Malkuta Mandala staking is available through Kingdom Within on Base. House-wide staking is in development." },
    ],
  }),
  component: Staking,
});

function Staking() {
  return (
    <>
      <PageHero title="Staking" subtitle="Malkuta Staking is live on Base Mainnet for eligible Malkuta Mandala NFTs, with rewards paid in KINGJOSHI. House-wide Sovereign Staking is coming soon." />
      <Section className="pt-4 sm:pt-6">
        <div className="grid items-start gap-6 md:grid-cols-2">
          <article className="glass rounded-2xl border border-primary/25 p-6 sm:p-8">
            <span className="rounded-full border border-emerald-400/40 px-2.5 py-1 text-xs text-emerald-300">Live on Base</span>
            <h2 className="mt-4 font-display text-2xl">Kingdom Within · Malkuta Staking</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Stake eligible Malkuta Mandala NFTs on Base Mainnet. The contract distributes KINGJOSHI rewards based on time staked. Check the dashboard for current availability and the reward reserve before staking.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <GoldButton href={MALKUTA_STAKING_URL} external>Open Malkuta Staking</GoldButton>
              <a href={MALKUTA_STAKING_CONTRACT} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">View Base contract</a>
            </div>
          </article>
          <article className="glass rounded-2xl border border-white/10 p-6 sm:p-8">
            <span className="rounded-full border border-white/20 px-2.5 py-1 text-xs text-muted-foreground">Coming soon</span>
            <h2 className="mt-4 font-display text-2xl">House of Joshi · Sovereign Staking</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The broader program is in development.
            </p>
          </article>
        </div>
      </Section>
    </>
  );
}
