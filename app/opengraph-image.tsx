import { ImageResponse } from "next/og";

export const alt = "Vuqentra — Custom Software, SaaS, Websites & E-commerce Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#FBF8F3",
          color: "#1A1715",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "Georgia, serif",
          border: "18px solid #F5EFE6",
        }}
      >
        {/* Top Studio Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "54px",
                height: "54px",
                borderRadius: "14px",
                backgroundColor: "#1A1715",
                color: "#FBF8F3",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 700,
                fontFamily: "sans-serif",
              }}
            >
              V
            </div>
            <div style={{ display: "flex", alignItems: "baseline", fontSize: "38px" }}>
              <span>Vuqentra</span>
              <span style={{ color: "#C85A32" }}>.</span>
            </div>
          </div>

          <div
            style={{
              fontSize: "18px",
              fontFamily: "sans-serif",
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "#B34A24",
              fontWeight: 600,
            }}
          >
            Software &amp; Product Studio
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "62px",
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "#1A1715",
            }}
          >
            Custom software, SaaS platforms &amp; e-commerce built for growth.
          </div>
          <div
            style={{
              fontSize: "24px",
              fontFamily: "sans-serif",
              lineHeight: 1.45,
              color: "#5C544D",
            }}
          >
            Web applications • WordPress &amp; WooCommerce • API integrations • Studio products
          </div>
        </div>

        {/* Bottom Accent Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(26, 23, 21, 0.14)",
            paddingTop: "24px",
            fontSize: "19px",
            fontFamily: "sans-serif",
            color: "#5C544D",
          }}
        >
          <span>BookItStays &bull; MyPOS &bull; CrewTaskFlow &bull; Squadora</span>
          <span style={{ color: "#C85A32", fontWeight: 600 }}>Start a project →</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
