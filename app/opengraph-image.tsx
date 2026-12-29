import { ImageResponse } from "next/og";

export const alt = "Ravi Teja | Data Analyst";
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
          flexDirection: "column",
          justifyContent: "center",
          background: "#121212",
          padding: "72px 88px",
          borderLeft: "16px solid #FFC627",
        }}
      >
        <div style={{ display: "flex", fontSize: 104, fontWeight: 900, color: "#FFFFFF", letterSpacing: -3 }}>
          Ravi Teja
        </div>
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700, color: "#FFC627", marginTop: 12 }}>
          Data Analyst | Business Intelligence Analyst
        </div>
        <div style={{ display: "flex", fontSize: 38, color: "#d4d4d8", marginTop: 48, lineHeight: 1.3, maxWidth: 940 }}>
          I build dashboards and automation tools that cut manual work from hours to minutes.
        </div>
      </div>
    ),
    { ...size }
  );
}
