import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
export const size = { width: 1200, height: 630 };
export const alt = "Conditra Hacks — The most cracked high schoolers in Paris.";
export default async function Image() {
  const logo = await readFile("public/mark.svg", "base64");
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#d3ddad",
        width: "100%",
        height: "100%",
        padding: 75,
        fontSize: 42,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <img
          src={"data:image/svg+xml;base64," + logo}
          width={80}
          height={76}
          alt=""
        />{" "}
        Conditra Hacks
      </div>
      <div style={{ fontSize: 102, letterSpacing: -6, lineHeight: 1 }}>
        The most cracked high schoolers in Paris.
      </div>
    </div>,
    size,
  );
}
