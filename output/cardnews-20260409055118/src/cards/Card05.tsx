import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

interface CardProps {
  durationInFrames: number;
}

export const Card05: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const imgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  const steps = [
    { num: "01", text: "카다이프를 170도에서 바삭하게 굽기" },
    { num: "02", text: "피스타치오 스프레드와 골고루 섞기" },
    { num: "03", text: "버터에 녹인 마시멜로우로 감싸기" },
    { num: "04", text: "코코아 파우더로 코팅하면 완성!" },
  ];

  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column" as const, opacity: fadeOut }}>
      <div style={{ width: "100%", height: "55%", overflow: "hidden", position: "relative" }}>
        <Img
          src={staticFile("card-05.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: imgOpacity }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, transparent 60%, rgba(247,244,238,0.4) 100%)",
          }}
        />
      </div>
      <div
        style={{
          width: "100%",
          flex: 1,
          padding: "40px 72px 90px 72px",
          display: "flex",
          flexDirection: "column" as const,
          justifyContent: "center",
          background: "#F7F4EE",
          position: "relative",
        }}
      >
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: 28,
            letterSpacing: "0.12em",
            textTransform: "uppercase" as const,
            color: "#D4563A",
            opacity: bodyOpacity,
            marginBottom: 12,
          }}
        >
          Recipe
        </div>
        <h2
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: 48,
            lineHeight: 1.1,
            color: "#1A1A1A",
            letterSpacing: "0.03em",
            textTransform: "uppercase" as const,
            opacity: titleOpacity,
            marginBottom: 24,
          }}
        >
          4단계 레시피
        </h2>
        <div style={{ display: "flex", flexDirection: "column" as const, gap: 10, opacity: bodyOpacity }}>
          {steps.map((step) => (
            <div
              key={step.num}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 14,
              }}
            >
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 26,
                  color: "#D4563A",
                  letterSpacing: "0.05em",
                  flexShrink: 0,
                  paddingTop: 2,
                  minWidth: 36,
                }}
              >
                {step.num}
              </div>
              <p
                style={{
                  fontFamily: "'Noto Sans KR', sans-serif",
                  fontWeight: 400,
                  fontSize: 30,
                  color: "#1A1A1A",
                  lineHeight: 1.45,
                }}
              >
                {step.text}
              </p>
            </div>
          ))}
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
            color: "rgba(0,0,0,0.3)",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          5 / 7
        </div>
      </div>
    </AbsoluteFill>
  );
};
