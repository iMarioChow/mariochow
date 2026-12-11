export type Experience = { name: string; role: string; time: string; current?: boolean };

export const EXPERIENCE: Experience[] = [
  { name: "IOSG Ventures", role: "Investment Analyst", time: "Jun 2026 – Present", current: true },
  { name: "Binance", role: "Project Management Office Intern", time: "Sep 2025 – May 2026" },
  { name: "IOSG Ventures", role: "Research Intern", time: "May 2025 – Aug 2025" },
  { name: "CryptoHK", role: "Programmer Intern", time: "Sep 2024 – Dec 2024" },
];

export const EDUCATION = {
  school: "HKUST",
  full: "The Hong Kong University of Science and Technology",
  href: "https://hkust.edu.hk",
  major: "BSc in Quantitative Finance",
  majorHref: "https://fina.hkust.edu.hk/programs/bsc-in-quantitative-finance/bsc-qf-overview",
  modules: [
    "Calculus I/II/III",
    "Linear Algebra",
    "ODE",
    "Probability & Statistics",
    "Econometrics",
    "Economics",
    "Corporate Finance",
    "Derivatives",
    "Machine Learning",
    "Quantitative Trading",
  ],
};

export type LinkItem = { label: string; handle: string; href: string; icon: "x" | "ig" | "tg" | "in" | "md" };

export const LINKS: LinkItem[] = [
  { label: "X / Twitter", handle: "@mariochow98k", href: "https://x.com/mariochow98k", icon: "x" },
  { label: "Instagram", handle: "@emocryptoboy", href: "https://www.instagram.com/emocryptoboy/", icon: "ig" },
  { label: "Telegram", handle: "@von98", href: "https://t.me/von98", icon: "tg" },
  { label: "LinkedIn", handle: "mario-chow", href: "https://www.linkedin.com/in/mario-chow/", icon: "in" },
  { label: "Medium", handle: "@mariochow_5507", href: "https://medium.com/@mariochow_5507", icon: "md" },
];

export type Topic = "AI x Crypto" | "Hyperliquid" | "Ethereum" | "Tokenized stocks";
export type Source = "IOSG" | "X";

export type Paper = {
  id: string;
  title: string;
  kicker: string;
  date: string; // ISO
  outlet: string;
  href: string;
  topic: Topic;
  source: Source;
  tags: string[];
  summary: string;
  stat: { value: string; caption: string };
};

// Authored by Mario Chow, published by IOSG Ventures or on X. Sorted newest first below.
const PAPERS: Paper[] = [
  {
    id: "miners-ai-landlords",
    title: "Selling the Plug: Why Bitcoin Miners Became AI Landlords",
    kicker: "BTC miners",
    date: "2026-10-29",
    outlet: "X Article",
    href: "https://x.com/mariochow98k/status/2115696185080156605",
    topic: "AI x Crypto",
    source: "X",
    tags: ["Bitcoin mining", "AI datacentres"],
    summary:
      "A megawatt of mining nets about $0.34m a year; leased to an AI tenant it earns roughly $1.9m, locked in for 15 to 20 years. What miners really sell is the three-to-four-year wait for a grid connection. Nine listed miners have signed lease books, and their stocks now trade like leveraged AI developers, not bitcoin proxies.",
    stat: { value: "5.6×", caption: "operating income per MW from an AI lease vs mining ($1.9m vs $0.34m a year)" },
  },
  {
    id: "vvv-venice",
    title: "$VVV deep dive: how Venice makes money, and what VVV and DIEM get",
    kicker: "Venice / $VVV",
    date: "2026-10-28",
    outlet: "X Article",
    href: "https://x.com/mariochow98k/status/2115283032018223265",
    topic: "AI x Crypto",
    source: "X",
    tags: ["AI tokens", "Value accrual"],
    summary:
      "Most AI tokens ask you to imagine the business; Venice lets you count it. Sales traced on chain from the burn wallet run at $130M a year, 80% API credits. Claude and GPT are resold at roughly zero margin, and about $11.5M a year of buy-and-burn plus $10.5M of DIEM credit reaches the tokens.",
    stat: { value: "$130M", caption: "annualised Venice sales, counted on chain from the Base burn wallet" },
  },
  {
    id: "chip-usdai",
    title: "Musk Says the Neoclouds Will Die. $CHIP Lending to Them Just Rallied 17% With Token Buyback News",
    kicker: "USD.AI / $CHIP",
    date: "2026-10-27",
    outlet: "X Article",
    href: "https://x.com/mariochow98k/status/2115004066971689186",
    topic: "AI x Crypto",
    source: "X",
    tags: ["GPU lending", "Buybacks"],
    summary:
      "USD.AI lends to small GPU clouds against their servers, and its first open-market buyback ($1M) sparked a 17% rally the day Musk called neoclouds doomed. Right direction, wrong size: the April 2027 unlock cliff is about 150 times the buyback. Verdict: overhyped.",
    stat: { value: "~150×", caption: "next-12-month CHIP unlocks vs the $1M buyback (~$150M)" },
  },
  {
    id: "papertrade",
    title: "Papertrade: a casino that pays its house edge back to the losers",
    kicker: "Papertrade",
    date: "2026-10-12",
    outlet: "X Article",
    href: "https://x.com/mariochow98k/status/2109529118643827166",
    topic: "Hyperliquid",
    source: "X",
    tags: ["Perps", "HyperEVM"],
    summary:
      "A 1000x synthetic perp venue on HyperEVM where the only way to get the token is to lose money. Ignore the $573bn notional headline: traders are down $32.4M net, and most of it flowed straight back to the losers who staked.",
    stat: { value: "81%", caption: "of traders' $32.4M net losses paid out to PAPER stakers" },
  },
  {
    id: "amc-ap",
    title: "Should you worry about the AP minting while everyone apes the meme?",
    kicker: "Tokenized AMC",
    date: "2026-09-04",
    outlet: "X Article",
    href: "https://x.com/mariochow98k/status/2095826190225297702",
    topic: "Tokenized stocks",
    source: "X",
    tags: ["Memes", "Authorised Participant"],
    summary:
      "$CINEMA and $MEME are quoted in tokenized AMC, so buying the meme buys the stock token, which depegged 7x twice in a day. Replays every mint to test whether the Authorised Participant kept up. It did, on a roughly 30-minute fuse.",
    stat: { value: "6.97×", caption: "growth in the AMC stock token's float in five and a half hours" },
  },
  {
    id: "thin-quote",
    title: "The Thin Quote Trade: short squeeze on memecoins quoted in tokenized stocks, does it work?",
    kicker: "$BONER / $JINQIAN",
    date: "2026-09-03",
    outlet: "X Article",
    href: "https://x.com/mariochow98k/status/2095466547380965397",
    topic: "Tokenized stocks",
    source: "X",
    tags: ["Memes", "Robinhood Chain"],
    summary:
      "Robinhood Chain launchpads now price memes in stock tokens, and the pitch is a squeeze that forces desks to buy real shares. Neither live case is a squeeze, and they fail for opposite reasons. What decides it is who is allowed to mint.",
    stat: { value: "1 of 2", caption: "cases where buying pressure can even reach the listed stock" },
  },
  {
    id: "memes-ape-stocks",
    title: "When Memes Ape Stocks: Anatomy of a Tokenized-Equity Squeeze",
    kicker: "Tokenized equities",
    date: "2026-08-17",
    outlet: "X Article",
    href: "https://x.com/mariochow98k/status/2089191837814898958",
    topic: "Tokenized stocks",
    source: "X",
    tags: ["Memes", "AMMs"],
    summary:
      "Tokenized GameStop and SPY both blew out this summer, with market makers and APs on hand. An explainer on stock-paired meme pools, the AMM mechanics underneath, and why none of the safeguards could create tokens fast enough.",
    stat: { value: "16×", caption: "GME token print over the share price ($339.93 vs $21)" },
  },
  {
    id: "hip4",
    title: "HIP-4: Hyperliquid's prediction market, why can't it catch up to Polymarket?",
    kicker: "HIP-4",
    date: "2026-10-06",
    outlet: "ChainCatcher",
    href: "https://www.chaincatcher.com/en/article/2294326",
    topic: "Hyperliquid",
    source: "IOSG",
    tags: ["Prediction markets", "Hyperliquid"],
    summary:
      "HIP-4 folds binary outcomes into Hyperliquid's unified margin, which is the better design on paper. The volume never showed up. The parts are well assembled, but the crowd has not arrived.",
    stat: { value: "1,400×", caption: "Kalshi's September volume over HIP-4's ($59.3B vs $51M)" },
  },
  {
    id: "hip3",
    title: "HIP-3: An Expensive Entry Ticket, Not a Buyable Moat",
    kicker: "HIP-3",
    date: "2026-09-15",
    outlet: "TechFlow",
    href: "https://www.techflowpost.com/en-US/article/33987",
    topic: "Hyperliquid",
    source: "IOSG",
    tags: ["Perps", "Hyperliquid"],
    summary:
      "Anyone can deploy a perp market on Hyperliquid, yet one venue takes 97.8% of HIP-3 volume. For the challengers, running a venue earns about a fifth of what simply staking the same HYPE would.",
    stat: { value: "223×", caption: "HYPE locked by nine challengers vs their lifetime deployer revenue ($167M vs $747K)" },
  },
  {
    id: "eip8363",
    title: "EIP-8363: Ethereum's Issuance Decision",
    kicker: "EIP-8363",
    date: "2026-08-27",
    outlet: "IOSG on X",
    href: "https://x.com/IOSGVC/status/2092900371689803794",
    topic: "Ethereum",
    source: "IOSG",
    tags: ["Monetary policy", "Staking"],
    summary:
      "With the fee burn down 98% since 2022, issuance is the only supply lever Ethereum has left. Models where the proposal settles staking (26–34% of supply) and tests whether ETH's yield has ever explained its price.",
    stat: { value: "2.4%", caption: "of new ETH issuance that the fee burn still offsets" },
  },
  {
    id: "robinhood",
    title: "Casino or Settlement Layer? Robinhood Chain's RWA problem",
    kicker: "Robinhood Chain",
    date: "2026-07-21",
    outlet: "IOSG on X",
    href: "https://x.com/IOSGVC/article/2079499971163001214",
    topic: "Tokenized stocks",
    source: "IOSG",
    tags: ["Tokenized stocks", "L2"],
    summary:
      "Robinhood built its own L2 to own trading, settlement and collateral end to end. Three weeks in, memes and agents, not tokenized stocks, were doing the volume. Can the casino bootstrap the settlement layer?",
    stat: { value: "~$156M", caption: "CASHCAT market cap in week one, an order of magnitude above the chain's RWA stack" },
  },
  {
    id: "degen-arena",
    title: "Degen Arena for Battle: Hyperliquid",
    kicker: "Hyperliquid",
    date: "2025-06-24",
    outlet: "IOSG on Medium",
    href: "https://medium.com/iosg-ventures/degen-arena-for-battle-hyperliquid-0330d8db58b1",
    topic: "Hyperliquid",
    source: "IOSG",
    tags: ["Perps", "Governance"],
    summary:
      "How Hyperliquid became the arena for size traders, and what the March 2025 JELLY incident revealed about how much the validator set can step in when a market breaks.",
    stat: { value: "$210 → $80M", caption: "James Wynn's run, the case the piece opens on" },
  },
];

export const RESEARCH = [...PAPERS].sort((a, b) => b.date.localeCompare(a.date));

export const SOURCES: { id: "All" | Source; label: string }[] = [
  { id: "All", label: "All sources" },
  { id: "IOSG", label: "IOSG Ventures" },
  { id: "X", label: "On X" },
];

export const TOPICS: ("All" | Topic)[] = ["All", "AI x Crypto", "Hyperliquid", "Ethereum", "Tokenized stocks"];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function fmtDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export function citation(p: Paper) {
  const year = p.date.slice(0, 4);
  const pub = p.source === "IOSG" ? "IOSG Ventures" : "X (@mariochow98k)";
  return `Chow, M. (${year}). ${p.title}. ${pub}. ${p.href}`;
}
