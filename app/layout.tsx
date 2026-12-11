import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

const description =
  "Mario Chow, Investment Analyst at IOSG Ventures. Research on Hyperliquid, Ethereum, prediction markets and RWAs.";

export const metadata: Metadata = {
  metadataBase: new URL("https://marioc.xyz"),
  title: "Mario Chow",
  description,
  openGraph: {
    title: "Mario Chow",
    description,
    type: "website",
    url: "https://marioc.xyz",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mario Chow",
    description,
    creator: "@mariochow98k",
  },
};

// Runs before paint so a saved white theme never flashes black first.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${mono.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
