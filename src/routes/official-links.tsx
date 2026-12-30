import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero, Section } from "@/components/sites/Section";
import { COLLECTION_CONTRACTS, OFFICIAL_SOCIALS, OFFICIAL_TOKENS } from "@/lib/official-links";

export const Route = createFileRoute("/official-links")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://thehouseofjoshi.com/official-links" }],
    meta: [
      { title: "Official Links — House of Joshi" },
      { name: "description", content: "Find House of Joshi token and NFT collection contracts, social accounts, and support links." },
    ],
  }),
  component: OfficialLinks,
});

function ContractList({ contracts }: { contracts: readonly { name: string; chain: string; url: string; symbol?: string }[] }) {
  return (
    <ul className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
      {contracts.map(contract => (
        <li key={contract.url}>
          <a href={contract.url} target="_blank" rel="noopener noreferrer"
            className="glass flex h-full items-start justify-between gap-3 rounded-xl p-5 hover:border-primary/50 focus-visible:outline-primary">
            <div className="min-w-0">
              <h3 className="font-display text-lg">{contract.name} {contract.symbol && <span className="text-sm text-primary">{contract.symbol}</span>}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{contract.chain}</p>
              <code className="mt-2 block break-all text-xs">{contract.url.split("/").at(-1)}</code>
            </div>
            <ArrowUpRight size={18} className="shrink-0 text-primary" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function OfficialLinks() {
  return (
    <>
      <PageHero title="Official Links" subtitle="House of Joshi contract addresses, social accounts, and support." />
      <Section title="Token contracts"><ContractList contracts={OFFICIAL_TOKENS} /></Section>
      <Section title="Collection contracts"><ContractList contracts={COLLECTION_CONTRACTS} /></Section>
      <Section title="Socials and support">
        <ul className="mx-auto flex max-w-5xl flex-wrap gap-4">
          {OFFICIAL_SOCIALS.map(([label, url]) => (
            <li key={url}>
              <a href={url} className="glass inline-flex items-center gap-2 rounded-xl px-5 py-3 hover:border-primary/50">
                {label}<ArrowUpRight size={16} className="text-primary" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
