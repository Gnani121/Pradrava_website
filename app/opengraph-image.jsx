import { ImageResponse } from "next/og";

// The picture shown when a page is shared on WhatsApp or LinkedIn. A PNG, because
// neither of them shows an SVG.
export const alt = "Pradrava. Software that keeps businesses running.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "linear-gradient(140deg, #0a1128 0%, #10193c 60%, #0b3048 100%)", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 44 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: "linear-gradient(118deg, #4f46e5, #06b6d4)", display: "flex", alignItems: "center", justifyContent: "center", marginRight: 22 }}>P</div>
          Pradrava
        </div>
        <div style={{ display: "flex", fontSize: 84, lineHeight: 1.1, maxWidth: 960 }}>Software that keeps businesses running</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 34, color: "#a7b8da" }}>
          <div style={{ display: "flex" }}>Fluids for gas plants. Accounts for any business.</div>
          <div style={{ display: "flex", color: "#7dd3fc" }}>pradrava.com</div>
        </div>
      </div>
    ),
    size
  );
}
