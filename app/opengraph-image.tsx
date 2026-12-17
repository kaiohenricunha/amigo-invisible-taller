import { ImageResponse } from "next/og";
import { es } from "@/lib/i18n/es";

// Shared by every route (invite links included): one festive card, rendered at build time
// in the default language (link-preview crawlers send no language cookie).
export const alt = es.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 72,
          background: "#1a1114",
          border: "16px solid #c8102e",
          color: "#f6ecd9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ position: "relative", width: 220, height: 220, display: "flex", background: "#c8102e", borderRadius: 16 }}>
          <div style={{ position: "absolute", left: 90, top: 0, width: 40, height: 220, background: "#f2c14e" }} />
          <div style={{ position: "absolute", left: 0, top: 70, width: 220, height: 40, background: "#f2c14e" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 640 }}>
          <div style={{ fontSize: 88, fontWeight: 700, color: "#f2c14e" }}>{es.homeTitle}</div>
          <div style={{ fontSize: 40 }}>{es.ogText}</div>
        </div>
      </div>
    ),
    size,
  );
}
