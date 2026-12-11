import { ImageResponse } from "next/og";

export const alt = "Mario Chow, Investment Analyst at IOSG Ventures";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SPADE =
  "M50 6C58 20 90 38 90 60C90 76 76 86 63 83C57 82 53.5 78 52 74C53 84 57 91 66 96L34 96C43 91 47 84 48 74C46.5 78 43 82 37 83C24 86 10 76 10 60C10 38 42 20 50 6Z";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          padding: 80,
          background: "#000",
          color: "#fff",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 24, color: "rgba(255,255,255,0.6)", letterSpacing: 4, textTransform: "uppercase" }}>
            IOSG Ventures · Research
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 124, fontWeight: 700, letterSpacing: -4 }}>Mario Chow</div>
            <div style={{ fontSize: 32, color: "rgba(255,255,255,0.6)", marginTop: 12 }}>
              Hyperliquid · Ethereum · Prediction markets · RWAs
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "rgba(255,255,255,0.6)" }}>marioc.xyz</div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            alignSelf: "center",
            width: 250,
            height: 350,
            border: "3px solid #fff",
            borderRadius: 20,
            transform: "rotate(-4deg)",
          }}
        >
          <svg width="130" height="130" viewBox="0 0 100 100">
            <path d={SPADE} fill="#fff" />
          </svg>
        </div>
      </div>
    ),
    size
  );
}
