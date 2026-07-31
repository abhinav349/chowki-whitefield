"use client";
/* eslint-disable react-hooks/immutability -- react-three-fiber's useFrame is an
   imperative render-loop escape hatch: mutating camera/object3D properties per
   frame (instead of via setState) is the documented, performant way to drive
   animation and is unrelated to React's render purity rules. */

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import type { MotionValue } from "motion/react";
import "./ocean-material";

type OceanMaterialImpl = THREE.ShaderMaterial & {
  uTime: number;
  uElevation: number;
  uOpacity: number;
};

const FLAT_ROTATION_X = -Math.PI / 2;

export function OceanScene({
  scrollProgress,
}: {
  scrollProgress?: MotionValue<number>;
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const groupRef = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { camera } = useThree() as { camera: THREE.PerspectiveCamera };

  const geometry = useMemo(
    () => new THREE.PlaneGeometry(46, 60, 160, 200),
    []
  );

  useFrame((state, delta) => {
    const material = materialRef.current as OceanMaterialImpl | null;
    if (material) {
      material.uTime += delta;
    }

    pointer.current.x += (state.pointer.x - pointer.current.x) * 0.03;
    pointer.current.y += (state.pointer.y - pointer.current.y) * 0.03;

    if (groupRef.current) {
      groupRef.current.rotation.x = FLAT_ROTATION_X + pointer.current.y * 0.025;
      groupRef.current.rotation.z = pointer.current.x * 0.018;
    }

    const progress = scrollProgress?.get() ?? 0;
    camera.position.y = 1.3 - progress * 0.55;
    camera.position.z = 5 - progress * 2.4;
    camera.fov = 42 + progress * 6;
    camera.updateProjectionMatrix();
    camera.lookAt(0, 0.35, -14);

    if (material) {
      material.uOpacity = THREE.MathUtils.lerp(1, 0.4, progress);
    }
  });

  return (
    <>
      <color attach="background" args={["#050a08"]} />
      <fog attach="fog" args={["#050a08", 8, 30]} />

      <group ref={groupRef} position={[0, -0.7, -7]} rotation={[FLAT_ROTATION_X, 0, 0]}>
        <mesh geometry={geometry}>
          <oceanMaterial
            ref={materialRef}
            uElevation={1}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      <Sparkles
        count={70}
        scale={[20, 4, 24]}
        position={[0, 1.2, -10]}
        size={1.6}
        speed={0.2}
        opacity={0.45}
        color="#e3c988"
      />
    </>
  );
}
