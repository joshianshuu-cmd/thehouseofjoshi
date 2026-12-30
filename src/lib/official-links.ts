export const TOKENS = [
  { name: "Queen Joshi", symbol: "$QUEENJOSHI", chain: "Base", url: "https://basescan.org/token/0x1f2f727f043e5f92371f853084242a3584c70aa5" },
  { name: "King Joshi", symbol: "$KINGJOSHI", chain: "Base", url: "https://basescan.org/token/0x8a668278adb0638df48411dc9971e1ad29516483" },
  { name: "KIND", symbol: "$KIND", chain: "Cronos", url: "https://explorer.cronos.org/address/0xb65e00ea8a113a819628a240d4c1702db5cc7aae" },
  { name: "NBAA", symbol: "$NBAA", chain: "Cronos", url: "https://explorer.cronos.org/address/0x190fd3e5172a41f8048d3f9d82e2ee2b2f8a29dd" },
];

const polygonCollections = [
  ["Mergirlz Vol. 2", "0xae3520842d5a25e6e68e07906d37a3e6c0807c51"],
  ["Mergirlz Custom", "0x2d0116293d2f288614d0238e234161c18476fc58"],
  ["Mergirlz Exclusives", "0xc911d87a94cf65fb9de3a985b4c1dcb2708b1a32"],
  ["MetaOracles", "0xf082c7f100281da1008893872186da487d6b41b0"],
  ["Fifth Dimension", "0xaf8574e2dcfe275fe2a0c5ad1bab5e6691a4bdd2"],
  ["Reptile Verse", "0xc0ed4019e5d9548bbd392c27bd0fa98e4689fbfa"],
  ["Since 1980", "0x98ad01ef97c7b39c7ff27e9764de7c8c2fdf4ace"],
  ["Hologram Animals", "0xef04c80df4710e3965b46744b091cad6ba2fe37e"],
] as const;

export const OFFICIAL_TOKENS = [
  ...TOKENS,
  { name: "Kaboom", symbol: "$KABOOM", chain: "Base", url: "https://basescan.org/token/0x44A76199e0BDa48E715b8204C2d231DD712C2693" },
];

export const COLLECTION_CONTRACTS = [
  { name: "Agent X-84", chain: "Base", url: "https://basescan.org/address/0x9aCAA832F7C9CBaBf2F001b7bB01bE7b1279C226" },
  { name: "Kingdom Within — Malkuta Engine", chain: "Base", url: "https://basescan.org/address/0x3c626ff68e9a69526117b22d288ab71bda2b377a" },
  ...polygonCollections.map(([name, address]) => ({
    name,
    chain: "Polygon",
    url: `https://polygonscan.com/address/${address}`,
  })),
  {
    name: "Joshi Astrals",
    chain: "Arc",
    url: "https://explorer.arc.io/address/0x402f4ead8909145a57a45eeb27446111e6738c48",
  },
];

export const OFFICIAL_SOCIALS: [string, string][] = [
  ["X (Twitter)", "https://x.com/thehouseofjoshi"],
  ["Discord", "https://discord.com/invite/uH9zVeAwDu"],
  ["Instagram", "https://www.instagram.com/thehouseofjoshi"],
  ["Email", "mailto:support@thehouseofjoshi.com"],
];
