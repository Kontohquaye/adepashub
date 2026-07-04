"use client";

import FloatingLines from "./FloatingLines";

export default function Background() {
  return (
    <div className="absolute inset-0 -z-10">
      <FloatingLines
        enabledWaves={["top", "middle", "bottom"]}
        lineCount={[8]}
        lineDistance={[8]}
        bendRadius={8}
        bendStrength={-2}
        interactive
        parallax
        animationSpeed={1}
        linesGradient={["#ec4899", "#f472b6", "#fbcfe8"]}
        topWavePosition={{
          x: 0,
          y: 0,
          rotate: 0,
        }}
        middleWavePosition={{
          x: 0,
          y: 0,
          rotate: 0,
        }}
      />
    </div>
  );
}
