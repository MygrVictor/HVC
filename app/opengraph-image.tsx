import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** Image d'aperçu des liens partagés (LinkedIn, WhatsApp, Slack…), générée au build. */
export const alt = "HVC Agency, agence web à Nantes et Pornic : sites, SaaS, API et IA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** La police du site, version étroite et grasse ; sans réseau, la police par défaut prend le relais. */
async function displayFont() {
  try {
    const css = await fetch(
      "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@96,75,700",
      // un vieux navigateur se voit servir du TTF, le format que lit le générateur d'image
      { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 6.1) AppleWebKit/534.30" } },
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('truetype'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

export default async function Image() {
  const [logo, font] = await Promise.all([
    readFile(join(process.cwd(), "public/logo.png")),
    displayFont(),
  ]);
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
          background: "#18265a",
          color: "#ffffff",
          padding: "64px 72px",
          fontFamily: font ? "Bricolage" : undefined,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              background: "#ffffff",
              borderRadius: 14,
              padding: "14px 20px",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={208} height={100} alt="" />
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#cfe3f3" }}>hvcagency.fr</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 30, color: "#cfe3f3", marginBottom: 18 }}>
            Agence web · Nantes et Pornic
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 86,
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: "-0.02em",
            }}
          >
            <span>Sites, SaaS, intégrations API</span>
            <span>et IA sur mesure.</span>
          </div>
        </div>

        <div style={{ display: "flex", height: 10, width: 220, background: "#0f6088", borderRadius: 5 }} />
      </div>
    ),
    {
      ...size,
      ...(font && { fonts: [{ name: "Bricolage", data: font, weight: 700 as const, style: "normal" as const }] }),
    },
  );
}
