import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

interface CardProps {
  durationInFrames: number;
}

export const Card06: React.FC<CardProps> = ({ durationInFrames }) => {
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
        src={staticFile("card-06.png")}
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
            letterSpacing: "0.1em",
            textTransform: "uppercase" as const,
            color: "#D4563A",
            opacity: bodyOpacity,
            marginBottom: 16,
          }}
        >
          Market Impact
        </div>
        <h2
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: 60,
            lineHeight: 1.1,
            color: "#F7F4EE",
            letterSpacing: "0.02em",
            textTransform: "uppercase" as const,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 32,
          }}
        >
          매출
          <br />
          350배 폭증
        </h2>
        <div
          style={{
            display: "flex",
            flexDirection: "column" as const,
            gap: 16,
            opacity: bodyOpacity,
          }}
        >
          {[
            { stat: "350×", desc: "디저트 업종 매출 급증" },
            { stat: "6~7천원", desc: "개당 가격 (배달앱 기준)" },
            { stat: "100만+", desc: "유튜브 레시피 재생수" },
          ].map((item) => (
            <div
              key={item.stat}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 40,
                  color: "#D4563A",
                  letterSpacing: "-0.01em",
                  minWidth: 120,
                  flexShrink: 0,
                }}
              >
                {item.stat}
              </div>
              <div
                style={{
                  fontFamily: "'Noto Sans KR', sans-serif",
                  fontWeight: 400,
                  fontSize: 32,
                  color: "rgba(247,244,238,0.85)",
                  lineHeight: 1.4,
                }}
              >
                {item.desc}
              </div>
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
        6 / 7
      </div>
    </AbsoluteFill>
  );
};
