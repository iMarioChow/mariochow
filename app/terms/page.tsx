import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service · emocryptoboy poster",
  description: "Terms of Service for emocryptoboy poster, a personal video posting tool.",
};

export default function Terms() {
  return (
    <main className="wrap legal">
      <p className="eyebrow">emocryptoboy poster</p>
      <h1>Terms of Service</h1>
      <p className="legal-date">Last updated: 27 November 2026</p>

      <h2>What this app is</h2>
      <p>
        emocryptoboy poster is a personal tool run by Mario Chow. It uploads videos that Mario
        made himself to his own accounts on TikTok, YouTube, Instagram and X (@emocryptoboy).
        It is not offered to the public and has no other users.
      </p>

      <h2>Use</h2>
      <p>
        The app only acts on accounts its owner has connected and authorised. It posts only
        content its owner created or has the right to publish, and it follows the terms and
        community guidelines of each platform it posts to.
      </p>

      <h2>Content</h2>
      <p>
        Videos posted with this app are crypto explainers and commentary. They are for
        information and entertainment only and are not financial advice.
      </p>

      <h2>No warranty</h2>
      <p>
        The app is provided as is, without any warranty. The owner may change or stop it at any
        time.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: message{" "}
        <a href="https://x.com/emocryptoboy" target="_blank" rel="noopener noreferrer">@emocryptoboy</a>{" "}
        on X.
      </p>

      <p className="legal-foot"><a href="/privacy">Privacy Policy</a> · <a href="/">marioc.xyz</a></p>
    </main>
  );
}
