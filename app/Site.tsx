"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { EDUCATION, EXPERIENCE, LINKS, RESEARCH, SOURCES, TOPICS, citation, fmtDate, type LinkItem, type Paper } from "./data";

type Theme = "dark" | "light";
type SuitKind = "spade" | "heart" | "diamond" | "club";

const SPADE =
  "M50 6C58 20 90 38 90 60C90 76 76 86 63 83C57 82 53.5 78 52 74C53 84 57 91 66 96L34 96C43 91 47 84 48 74C46.5 78 43 82 37 83C24 86 10 76 10 60C10 38 42 20 50 6Z";
const HEART = "M50 90C50 90 10 62 10 36C10 22 21 12 33 12C41 12 47 17 50 24C53 17 59 12 67 12C79 12 90 22 90 36C90 62 50 90 50 90Z";
const DIAMOND = "M50 4C60 22 72 38 88 50C72 62 60 78 50 96C40 78 28 62 12 50C28 38 40 22 50 4Z";

// Black suits are solid, red suits are drawn as outlines so the deck stays black and white.
function Suit({ kind, size = 12 }: { kind: SuitKind; size?: number }) {
  const p = { width: size, height: size, viewBox: "0 0 100 100", "aria-hidden": true, className: `suit suit-${kind}` } as const;
  if (kind === "spade")
    return (
      <svg {...p}>
        <path d={SPADE} />
      </svg>
    );
  if (kind === "club")
    return (
      <svg {...p}>
        <circle cx="50" cy="29" r="19" />
        <circle cx="28" cy="57" r="19" />
        <circle cx="72" cy="57" r="19" />
        <circle cx="50" cy="52" r="12" />
        <path d="M46 56C46 76 42 87 32 96H68C58 87 54 76 54 56Z" />
      </svg>
    );
  return (
    <svg {...p}>
      <path d={kind === "heart" ? HEART : DIAMOND} />
    </svg>
  );
}

function Icon({ kind }: { kind: LinkItem["icon"] }) {
  const p = { width: 14, height: 14, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true } as const;
  if (kind === "x")
    return (
      <svg {...p}>
        <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.7H5.58l11.09 14.5Z" />
      </svg>
    );
  if (kind === "ig")
    return (
      <svg {...p}>
        <path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2Zm0 4.66a5.14 5.14 0 1 0 0 10.28 5.14 5.14 0 0 0 0-10.28Zm0 8.48a3.34 3.34 0 1 1 0-6.68 3.34 3.34 0 0 1 0 6.68Zm5.34-9.89a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z" />
      </svg>
    );
  if (kind === "tg")
    return (
      <svg {...p}>
        <path d="M21.9 4.3 18.7 19.4c-.24 1.07-.87 1.33-1.76.83l-4.87-3.59-2.35 2.26c-.26.26-.48.48-.98.48l.35-4.96 9.03-8.16c.39-.35-.09-.54-.61-.2L6.35 13.1l-4.8-1.5c-1.04-.33-1.06-1.04.22-1.54L20.5 2.85c.87-.32 1.63.2 1.4 1.45Z" />
      </svg>
    );
  if (kind === "in")
    return (
      <svg {...p}>
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.83v1.5h.05c.53-1 1.84-2.05 3.79-2.05 4.05 0 4.8 2.66 4.8 6.13v6.42h-4v-5.7c0-1.36-.03-3.1-1.89-3.1-1.9 0-2.18 1.48-2.18 3v5.8h-4.4v-11Z" />
      </svg>
    );
  return (
    <svg {...p}>
      <path d="M13.5 12a6.75 6.75 0 1 1-13.5 0 6.75 6.75 0 0 1 13.5 0Zm7.4 0c0 3.54-1.51 6.42-3.38 6.42S14.15 15.54 14.15 12s1.5-6.42 3.37-6.42S20.9 8.46 20.9 12ZM24 12c0 3.17-.53 5.75-1.19 5.75-.65 0-1.18-2.58-1.18-5.75s.53-5.75 1.18-5.75C23.47 6.25 24 8.83 24 12Z" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function CardIndex({ rank = "A", suit = "spade" }: { rank?: string; suit?: "spade" | "heart" }) {
  return (
    <g>
      <text x="25" y="52" className="c-rank">
        {rank}
      </text>
      <g transform="translate(23 60) scale(0.17)">
        {suit === "spade" ? <path d={SPADE} className="c-ink" /> : <path d={HEART} className="c-line" />}
      </g>
    </g>
  );
}

function KingFace() {
  return (
    <svg viewBox="0 0 250 350" className="card-svg" aria-hidden>
      <rect className="c-paper" x="1" y="1" width="248" height="348" rx="16" />
      <rect className="c-frame" x="12" y="12" width="226" height="326" rx="9" />
      <CardIndex rank="K" suit="heart" />
      <g transform="rotate(180 125 175)">
        <CardIndex rank="K" suit="heart" />
      </g>
      <circle className="c-ring" cx="125" cy="175" r="94" />
      <circle className="c-ring dashed" cx="125" cy="175" r="68" />
      <g transform="translate(75 122)" className="c-crown">
        <path d="M10 30L28 52L50 18L72 52L90 30L82 78H18Z" />
        <path d="M18 86H82" />
        <circle cx="10" cy="30" r="4" />
        <circle cx="50" cy="18" r="4" />
        <circle cx="90" cy="30" r="4" />
      </g>
      <g transform="translate(111 194) scale(0.28)">
        <path d={HEART} className="c-line" />
      </g>
    </svg>
  );
}

function AceFace() {
  return (
    <svg viewBox="0 0 250 350" className="card-svg" aria-hidden>
      <defs>
        <path id="orbit-path" d="M125 175m-80 0a80 80 0 1 1 160 0a80 80 0 1 1 -160 0" />
      </defs>
      <rect className="c-paper" x="1" y="1" width="248" height="348" rx="16" />
      <rect className="c-frame" x="12" y="12" width="226" height="326" rx="9" />
      <CardIndex />
      <g transform="rotate(180 125 175)">
        <CardIndex />
      </g>
      <circle className="c-ring" cx="125" cy="175" r="94" />
      <circle className="c-ring dashed" cx="125" cy="175" r="68" />
      <g className="c-orbit">
        <text className="c-orbit-text">
          <textPath href="#orbit-path" textLength="500" lengthAdjust="spacing">
            MARIO CHOW · INVESTMENT ANALYST · IOSG VENTURES · HKUST QUANT FINANCE ·
          </textPath>
        </text>
      </g>
      <g transform="translate(73 122) scale(1.04)">
        <path d={SPADE} className="c-ink" />
      </g>
    </svg>
  );
}

function CardBack({ id, monogram = false }: { id: string; monogram?: boolean }) {
  return (
    <svg viewBox="0 0 250 350" className="card-svg" aria-hidden>
      <defs>
        <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0H14M0 0V14" className="c-hatch" />
        </pattern>
      </defs>
      <rect className="c-paper" x="1" y="1" width="248" height="348" rx="16" />
      <rect x="12" y="12" width="226" height="326" rx="9" style={{ fill: `url(#${id})` }} />
      <rect className="c-frame strong" x="12" y="12" width="226" height="326" rx="9" />
      {monogram && (
        <>
          <ellipse className="c-medal" cx="125" cy="175" rx="60" ry="80" />
          <ellipse className="c-frame" cx="125" cy="175" rx="52" ry="72" />
          <text x="125" y="191" textAnchor="middle" className="c-mono">
            MC
          </text>
        </>
      )}
    </svg>
  );
}

function Deck() {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="deck-wrap">
      <div className="deck">
        <div className="card card-behind">
          <KingFace />
        </div>
        <button
          type="button"
          className={flipped ? "card card-front flipped" : "card card-front"}
          onClick={() => setFlipped((f) => !f)}
          aria-label={flipped ? "Turn the card face up" : "Turn the card over"}
          aria-pressed={flipped}
        >
          <span className="flip">
            <span className="face">
              <AceFace />
            </span>
            <span className="face back">
              <CardBack id="lattice-front" monogram />
            </span>
          </span>
        </button>
      </div>
      <p className="deck-note">A♠ + K♥ = 21 · blackjack</p>
    </div>
  );
}

function Education() {
  return (
    <section className="edu" aria-label="Education">
      <div className="sec-head small">
        <Suit kind="heart" size={10} />
        <h2>Education</h2>
        <span className="rule" aria-hidden />
      </div>
      <a href={EDUCATION.href} target="_blank" rel="noopener noreferrer" className="edu-school">
        <span>{EDUCATION.school}</span>
        <Arrow />
      </a>
      <p className="edu-full">{EDUCATION.full}</p>
      <p className="edu-major">
        <span className="branch" aria-hidden>
          └─
        </span>
        <a href={EDUCATION.majorHref} target="_blank" rel="noopener noreferrer" className="edu-major-link">
          {EDUCATION.major}
          <Arrow />
        </a>
      </p>
      <p className="edu-label">Key modules</p>
      <ul className="modules">
        {EDUCATION.modules.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
    </section>
  );
}

function SectionHead({ suit, label, aside }: { suit: SuitKind; label: string; aside?: string }) {
  return (
    <div className="sec-head">
      <Suit kind={suit} size={11} />
      <h2>{label}</h2>
      <span className="rule" aria-hidden />
      {aside && <span className="sec-aside">{aside}</span>}
    </div>
  );
}

function CiteButton({ paper }: { paper: Paper }) {
  const [done, setDone] = useState(false);
  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(citation(paper));
      setDone(true);
      setTimeout(() => setDone(false), 1600);
    } catch {
      /* clipboard blocked; ignore */
    }
  }, [paper]);
  return (
    <button type="button" className="act" onClick={copy} aria-live="polite">
      {done ? "copied" : "cite"}
    </button>
  );
}

function PaperRow({ paper, open, onToggle }: { paper: Paper; open: boolean; onToggle: () => void }) {
  const bodyId = `paper-${paper.id}`;
  return (
    <li className={open ? "paper open" : "paper"}>
      <button type="button" className="paper-head" aria-expanded={open} aria-controls={bodyId} onClick={onToggle}>
        <span className="paper-meta">
          <span>{fmtDate(paper.date)}</span>
          <span className="sep">/</span>
          <span>{paper.outlet}</span>
          <span className="sep">/</span>
          <span>{paper.topic}</span>
        </span>
        <span className="toggle" aria-hidden>
          {open ? "[−]" : "[+]"}
        </span>
        <span className="paper-title">{paper.title}</span>
      </button>
      {open && (
        <div className="paper-body" id={bodyId}>
          <p className="summary">{paper.summary}</p>
          <div className="stat">
            <span className="stat-value">{paper.stat.value}</span>
            <span className="stat-caption">{paper.stat.caption}</span>
          </div>
          <div className="paper-foot">
            <span className="tags">
              {paper.tags.map((t) => (
                <span key={t}>#{t.toLowerCase().replace(/\s+/g, "-")}</span>
              ))}
            </span>
            <span className="actions">
              <CiteButton paper={paper} />
              <a className="act solid" href={paper.href} target="_blank" rel="noopener noreferrer">
                read <Arrow />
              </a>
            </span>
          </div>
        </div>
      )}
    </li>
  );
}

function Experience() {
  return (
    <section id="experience" className="sec">
      <SectionHead suit="spade" label="Experience" aside={`${EXPERIENCE.length} roles`} />
      <ol className="xp">
        {EXPERIENCE.map((e) => (
          <li key={e.name + e.time} className={e.current ? "xp-row now" : "xp-row"}>
            <div className="xp-line">
              <span className="xp-name">{e.name}</span>
              <span className="leader" aria-hidden />
              <span className="xp-time">{e.time}</span>
            </div>
            <div className="xp-role">
              <span className="branch" aria-hidden>
                └─
              </span>
              {e.role}
              {e.current && <span className="tag">now</span>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Research() {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>("All");
  const [source, setSource] = useState<(typeof SOURCES)[number]["id"]>("All");
  const [open, setOpen] = useState<string | null>(RESEARCH[0]?.id ?? null);
  const bySource = useMemo(() => (source === "All" ? RESEARCH : RESEARCH.filter((p) => p.source === source)), [source]);
  const list = useMemo(() => (topic === "All" ? bySource : bySource.filter((p) => p.topic === topic)), [bySource, topic]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { All: bySource.length };
    bySource.forEach((p) => (c[p.topic] = (c[p.topic] || 0) + 1));
    return c;
  }, [bySource]);

  // Open the newest piece in whatever the filter leaves on screen.
  useEffect(() => {
    setOpen((cur) => (list.some((p) => p.id === cur) ? cur : list[0]?.id ?? null));
  }, [list]);

  return (
    <section id="research" className="sec">
      <SectionHead suit="diamond" label="Research" aside={`${RESEARCH.length} pieces`} />
      <p className="sec-sub">
        Published with{" "}
        <a href="https://x.com/IOSGVC" target="_blank" rel="noopener noreferrer" className="inline">
          IOSG Ventures
        </a>{" "}
        and on{" "}
        <a href="https://x.com/mariochow98k" target="_blank" rel="noopener noreferrer" className="inline">
          X
        </a>
        . Market structure, token value accrual and the on-chain data behind them.
      </p>

      <div className="filters">
        <div className="filter-row" role="group" aria-label="Filter by source">
          {SOURCES.map((o) => (
            <button
              key={o.id}
              type="button"
              aria-pressed={source === o.id}
              className={source === o.id ? "fbtn on" : "fbtn"}
              onClick={() => setSource(o.id)}
            >
              {o.label}
            </button>
          ))}
        </div>
        <div className="filter-row" role="group" aria-label="Filter by topic">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={topic === t}
              className={topic === t ? "fbtn on" : "fbtn"}
              onClick={() => setTopic(t)}
            >
              {t === "All" ? "All topics" : t}
              <span className="count">{counts[t] || 0}</span>
            </button>
          ))}
        </div>
      </div>

      <ul className="papers">
        {list.map((p) => (
          <PaperRow key={p.id} paper={p} open={open === p.id} onToggle={() => setOpen(open === p.id ? null : p.id)} />
        ))}
      </ul>
      {list.length === 0 && <p className="empty">Nothing here yet for this filter.</p>}

      <p className="note">IOSG pieces are syndicated in Chinese and English by ChainCatcher and TechFlow.</p>
    </section>
  );
}

function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);
  const toggle = useCallback(() => {
    setTheme((cur) => {
      const next: Theme = cur === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* storage blocked; the toggle still works for this visit */
      }
      return next;
    });
  }, []);
  return [theme, toggle];
}

export default function Site() {
  const [theme, toggleTheme] = useTheme();
  const tg = LINKS.find((l) => l.icon === "tg");

  return (
    <div className="shell">
      <aside className="side">
        <div className="side-inner">
          <header className="id">
            <h1 className="name">Mario Chow</h1>
            <p className="role">
              <span className="live" aria-hidden />
              Investment Analyst · IOSG Ventures
            </p>
          </header>

          <ul className="links">
            {LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="link" aria-label={`${l.label} ${l.handle}`}>
                  <Icon kind={l.icon} />
                  <span className="link-handle">{l.handle}</span>
                  <span className="link-arrow">
                    <Arrow />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <Deck />

          <Education />

          <p className="bio">
            Quant Finance grad from HKUST and full time crypto degen. Functioning alcoholic, gambling addict, and chain
            smoker who somehow found the one industry that rewards all three.
          </p>
        </div>
      </aside>

      <main className="main">
        <div className="topbar">
          <a className="bracket" href="#experience">
            [ experience ]
          </a>
          <a className="bracket" href="#research">
            [ research ]
          </a>
          <button
            type="button"
            className="bracket"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to white theme" : "Switch to black theme"}
          >
            [ {theme === "dark" ? "● black" : "○ white"} ]
          </button>
        </div>

        <Experience />
        <Research />

        <footer id="contact" className="sec foot">
          <SectionHead suit="club" label="Contact" />
          <p className="foot-contact">
            contact →{" "}
            <a href={tg?.href ?? "https://t.me/von98"} target="_blank" rel="noopener noreferrer">
              t.me/{(tg?.handle ?? "@von98").replace("@", "")}
            </a>
          </p>
          <div className="foot-bottom">
            <span>© {new Date().getFullYear()} Mario Chow</span>
            <a href="#top" onClick={(e) => (e.preventDefault(), window.scrollTo({ top: 0, behavior: "smooth" }))}>
              back to top ↑
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
