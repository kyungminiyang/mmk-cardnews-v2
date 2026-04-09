import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

interface CardProps {
  durationInFrames: number;
}

export const Card02: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [30, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <Img
        src={staticFile("card-02.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.75) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 80,
          right: 80,
        }}
      >
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: 30,
            letterSpacing: "0.12em",
            textTransform: "uppercase" as const,
            color: "#D4563A",
            opacity: bodyOpacity,
            marginBottom: 16,
          }}
        >
          식감의 비밀
        </div>
        <h2
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: 64,
            lineHeight: 1.1,
            color: "#F7F4EE",
            letterSpacing: "0.03em",
            textTransform: "uppercase" as const,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 28,
          }}
        >
          겉바속촉
          <br />
          의 비밀
        </h2>
        <div
          style={{
            display: "flex",
            flexDirection: "column" as const,
            gap: 12,
            opacity: bodyOpacity,
          }}
        >
          {[
            { label: "겉", text: "카다이프 — 중동식 바삭한 면" },
            { label: "속", text: "마시멜로우 × 피스타치오 크림" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  background: "#D4563A",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 24,
                  color: "#F7F4EE",
                  flexShrink: 0,
                }}
              >
                {item.label}
              </div>
              <p
                style={{
                  fontFamily: "'Noto Sans KR', sans-serif",
                  fontWeight: 400,
                  fontSize: 34,
                  color: "rgba(247,244,238,0.85)",
                  lineHeight: 1.4,
                }}
              >
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 28,
          fontWeight: 300,
          letterSpacing: 3,
          color: "rgba(247,244,238,0.4)",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        2 / 7
      </div>
    </AbsoluteFill>
  );
};
