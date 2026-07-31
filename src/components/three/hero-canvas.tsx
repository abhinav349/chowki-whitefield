"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import type { MotionValue } from "motion/react";
import { OceanScene } from "@/components/three/ocean-scene";

export default function HeroCanvas({
  scrollProgress,
}: {
  scrollProgress?: MotionValue<number>;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 1.3, 5], fov: 42, near: 0.1, far: 60 }}
      className="!absolute inset-0"
    >
      <Suspense fallback={null}>
        <OceanScene scrollProgress={scrollProgress} />
      </Suspense>
    </Canvas>
  );
}
