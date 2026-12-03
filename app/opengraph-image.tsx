import { ImageResponse } from "next/og";

export const alt = "Riyan Nugraha, Software Developer in Indonesia";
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
          padding: 48,
          backgroundColor: "#151518",
          color: "#f3f4f6",
        }}
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 56,
            border: "1px solid #32323b",
            backgroundColor: "#202026",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 56,
                height: 56,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 12,
                backgroundColor: "#38bdf8",
                color: "#082f49",
                fontSize: 36,
                fontWeight: 700,
              }}
            >
              R
            </div>
            <div style={{ color: "#7dd3fc", fontSize: 22, fontWeight: 600 }}>
              PORTFOLIO / INDONESIA
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontSize: 72, fontWeight: 700 }}>Riyan Nugraha</div>
            <div style={{ color: "#cbd5e1", fontSize: 32 }}>
              Software Developer
            </div>
          </div>
          <div style={{ color: "#9ca3af", fontSize: 22 }}>
            Next.js / React / TypeScript
          </div>
        </div>
      </div>
    ),
    size,
  );
}