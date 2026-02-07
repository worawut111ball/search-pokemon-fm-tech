import { ImageResponse } from "next/og";

// Route segment config
export const runtime = "edge";

// Image metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

// Image generation
export default function Icon() {
  return new ImageResponse(
    // ImageResponse JSX element
    <div
      style={{
        fontSize: 24,
        background: "transparent",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        borderRadius: "50%",
        border: "2px solid #212121",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Top Half (Red) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "50%",
          background: "#EF4444",
        }}
      />
      {/* Bottom Half (White) */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "50%",
          background: "#FFFFFF",
        }}
      />
      {/* Center Line */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: 0,
          right: 0,
          height: 4,
          background: "#212121",
          transform: "translateY(-50%)",
        }}
      />
      {/* Center Button */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 10,
          height: 10,
          background: "white",
          borderRadius: "50%",
          border: "2px solid #212121",
          transform: "translate(-50%, -50%)",
          zIndex: 10,
        }}
      />
    </div>,
    {
      ...size,
    },
  );
}
