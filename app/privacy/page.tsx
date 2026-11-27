import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy · emocryptoboy poster",
  description: "Privacy Policy for emocryptoboy poster, a personal video posting tool.",
};

export default function Privacy() {
  return (
    <main className="wrap legal">
      <p className="eyebrow">emocryptoboy poster</p>
      <h1>Privacy Policy</h1>
      <p className="legal-date">Last updated: 27 November 2026</p>

      <h2>Summary</h2>
      <p>
        emocryptoboy poster is a personal tool that posts its owner&apos;s own videos to his own
        social accounts. It does not collect, store or share data about anyone else.
      </p>

      <h2>What the app accesses</h2>
      <p>
        When the owner connects an account (TikTok, YouTube, Instagram or X), the app receives
        an access token and basic profile information for that account, such as its ID and
        display name, plus permission to upload and publish videos. On TikTok this covers the
        user.info.basic, video.upload and video.publish permissions.
      </p>

      <h2>How it is used</h2>
      <p>
        This information is used only to upload and publish the owner&apos;s videos and to check
        that a post went through. It is not sold, shared with advertisers or used for any other
        purpose.
      </p>

      <h2>Storage</h2>
      <p>
        Access tokens are held by Composio, the integration service the app uses to connect to
        each platform. Videos and captions stay on the owner&apos;s computer until they are posted.
      </p>

      <h2>Removing access</h2>
      <p>
        Access can be removed at any time in each platform&apos;s settings (on TikTok: Settings and
        privacy → Security → Manage app permissions). Once removed, the app can no longer post
        or read anything from that account.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy: message{" "}
        <a href="https://x.com/emocryptoboy" target="_blank" rel="noopener noreferrer">@emocryptoboy</a>{" "}
        on X.
      </p>

      <p className="legal-foot"><a href="/terms">Terms of Service</a> · <a href="/">marioc.xyz</a></p>
    </main>
  );
}
