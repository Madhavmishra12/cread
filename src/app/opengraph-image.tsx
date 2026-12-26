import { ImageResponse } from "next/og";

export const alt = "Credad Capital — Home loan solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "linear-gradient(120deg,#061424,#193e60)", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="96" height="96" viewBox="0 0 48 48">
            <rect width="48" height="48" rx="10" fill="#091b30" stroke="#c9a05e" strokeWidth="1" />
            <path d="M11 21 24 10l13 11" fill="none" stroke="#c9a05e" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M30.1 24.9A8 8 0 1 0 30.1 35.1" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />
            <circle cx="24" cy="30" r="2.3" fill="#c9a05e" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 64, fontWeight: 800 }}>
              <div style={{ display: "flex" }}>Cred</div>
              <div style={{ display: "flex", color: "#c9a05e", marginLeft: -9 }}>ad</div>
            </div>
            <div style={{ fontSize: 20, letterSpacing: 10, color: "rgba(255,255,255,.6)" }}>CAPITAL</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>Financing your next big step.</div>
          <div style={{ marginTop: 24, fontSize: 30, color: "#e3c38c" }}>Home loans · Loan against property · Balance transfer</div>
        </div>
      </div>
    ),
    size,
  );
}

export const dynamic = "force-static";
