import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#080B10",
          color: "#FFFFFF",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 6,
            color: "#00E5FF",
          }}
        >
          ASHANA TECHNOLOGIES
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 84,
            lineHeight: 0.95,
            letterSpacing: -2,
          }}
        >
          We Engineer Digital Growth.
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#9CA3AF" }}>
          Websites, products, and growth systems.
        </div>
      </div>
    ),
    { ...size },
  );
}
