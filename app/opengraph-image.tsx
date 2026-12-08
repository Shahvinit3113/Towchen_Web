import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — 24/7 Towing & Roadside Assistance`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "linear-gradient(135deg, #003EF9 0%, #081d52 55%, #070f26 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontSize: 38,
              fontWeight: 900,
              letterSpacing: "-0.03em",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.14)",
              border: "1px solid rgba(255,255,255,0.28)",
            }}
          >
            24/7 Emergency Dispatch
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 60,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: 980,
            }}
          >
            On-Demand Towing &amp; Roadside Assistance
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#cbd5e1",
              maxWidth: 920,
              lineHeight: 1.4,
            }}
          >
            15-minute average dispatch across Ahmedabad, Delhi NCR, Mumbai,
            Bengaluru, Hyderabad, Pune &amp; Chennai. Upfront pricing &amp; live GPS tracking.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: 24,
            fontSize: 22,
            fontWeight: 700,
            color: "#e2e8f0",
          }}
        >
          <span>Emergency Hotline: {siteConfig.emergencyPhone}</span>
          <span>Flatbed • EV Recovery • RSA</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
