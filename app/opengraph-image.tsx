import { ImageResponse } from "next/og";

export const alt = "Marss Real Estate: real listings, broken down by the numbers";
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
          background: "#0a0a0a",
          color: "#ffffff",
          padding: "72px 80px",
          borderBottom: "16px solid #eab308",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, color: "#eab308" }}>Marss Real Estate</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 82, lineHeight: 1.12 }}>
          <span>Real listings,</span>
          <span>broken down by the numbers.</span>
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#d1d5db" }}>marssrealestate.com</div>
      </div>
    ),
    size,
  );
}
