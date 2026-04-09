import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

interface CardProps {
  durationInFrames: number;
}

export const Card07: React.FC<CardProps> = ({ durationInFrames }) => {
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
        src={staticFile("card-07.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.45) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 80,
          right: 80,
          opacity: bodyOpacity,
        }}
      >
        <div
          style={{
            display: "inline-block",
            borderTop: "2px solid rgba(247,244,238,0.6)",
            borderBottom: "2px solid rgba(247,244,238,0.6)",
            padding: "8px 0",
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: 26,
            letterSpacing: "0.18em",
            textTransform: "uppercase" as const,
            color: "rgba(247,244,238,0.8)",
          }}
        >
          K-Dessert Wave
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 80,
          right: 80,
        }}
      >
        <h2
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: 58,
            lineHeight: 1.15,
            color: "#F7F4EE",
            letterSpacing: "0.03em",
            textTransform: "uppercase" as const,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 24,
          }}
        >
          이제
          <br />
          집에서도
          <br />
          만들어봐
        </h2>
        <p
          style={{
            fontFamily: "'Noto Sans KR', sans-serif",
            fontWeight: 400,
            fontSize: 34,
            color: "rgba(247,244,238,0.85)",
            lineHeight: 1.65,
            opacity: bodyOpacity,
            marginBottom: 24,
          }}
        >
          두바이도 한국 유튜브를 보고
          <br />
          두쫀쿠를 만들기 시작했습니다.
          <br />
          K-디저트의 역수출이 시작됐어요.
        </p>
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: 28,
            letterSpacing: "0.08em",
            textTransform: "uppercase" as const,
            color: "#D4563A",
            opacity: bodyOpacity,
          }}
        >
          냉장 5일 / 냉동 2주 보관 가능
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
        7 / 7
      </div>
    </AbsoluteFill>
  );
};
