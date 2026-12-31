import { ImageResponse } from "next/og";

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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #FFFFFF 0%, #F5F8FF 62%, #E8F0FE 100%)",
          fontFamily: "system-ui, -apple-system, sans-serif",
          borderTop: "8px solid #2563EB",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              background: "#101828",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              fontSize: "24px",
              fontWeight: 800,
            }}
          >
            T
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 800,
              letterSpacing: "0.06em",
              color: "#101828",
            }}
          >
            TEKSYNK
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: "900px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#101828",
            }}
          >
            Technology that moves your business forward.
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.45,
              color: "#475467",
            }}
          >
            Digital experiences, intelligent software, Teksynk CRM, and connected automation systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #D0D8E6",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#2563EB",
            fontWeight: 600,
          }}
        >
          <span>teksynk.com</span>
          <span style={{ color: "#667085", fontWeight: 500 }}>info@teksynk.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
