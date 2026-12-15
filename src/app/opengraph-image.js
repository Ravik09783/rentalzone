import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The preview image shown when a page of the site is shared on WhatsApp,
// Facebook and the like. Generated once at build time.

export const alt = "Rental Zone: projector and screen on rent in Chandigarh, Mohali, Zirakpur and Panchkula";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/rental_logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #090c1f 0%, #141a3a 60%, #3a0a14 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* The logo's "RENTAL" is white: it sits straight on the dark background. */}
          <img src={logoSrc} alt="" width={390} height={70} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1 }}>
            Projector & Screen on Rent · Sound · LED Wall · DJ
          </div>
          <div style={{ marginTop: 24, fontSize: 30, color: "#c7cbe0" }}>
            Zirakpur · Mohali · Chandigarh · Panchkula · Kharar · Dera Bassi
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 30 }}>
          <div style={{ display: "flex", background: "#c8102e", borderRadius: 999, padding: "12px 28px", fontWeight: 700 }}>
            Call / WhatsApp +91 79865 84344
          </div>
          <div style={{ marginLeft: 24, color: "#c7cbe0" }}>Since 2008</div>
        </div>
      </div>
    ),
    size
  );
}
