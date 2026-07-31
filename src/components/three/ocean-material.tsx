"use client";

import * as THREE from "three";
import { shaderMaterial } from "@react-three/drei";
import { extend } from "@react-three/fiber";

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uElevation;
  varying float vElevation;
  varying vec2 vUv;

  float wave(vec2 pos, float freq, float speed, float steepness, vec2 dir) {
    return sin(dot(pos, dir) * freq + uTime * speed) * steepness;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    float e = 0.0;
    e += wave(pos.xy, 0.22, 0.32, 0.22, normalize(vec2(1.0, 0.15)));
    e += wave(pos.xy, 0.5, 0.22, 0.1, normalize(vec2(-0.5, 1.0)));
    e += wave(pos.xy, 1.1, 0.55, 0.045, normalize(vec2(0.8, -0.5)));
    e += wave(pos.xy, 2.4, 0.85, 0.018, normalize(vec2(-1.0, -0.3)));

    pos.z += e * uElevation;
    vElevation = e;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uDeepColor;
  uniform vec3 uHorizonColor;
  uniform float uOpacity;
  uniform float uTime;
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    float depth = clamp(vUv.y, 0.0, 1.0);

    vec3 color = mix(uDeepColor, uDeepColor * 1.25, smoothstep(0.0, 0.65, depth));

    float horizonBand = smoothstep(0.87, 0.955, depth) * (1.0 - smoothstep(0.965, 1.0, depth));
    color = mix(color, uHorizonColor, horizonBand * 0.6);

    float pathX = (vUv.x - 0.5);
    float wobble = sin(uTime * 0.4 + vUv.y * 6.0) * 0.02;
    float glowPath = exp(-pow((pathX - wobble) * 5.0, 2.0));
    color += uHorizonColor * glowPath * horizonBand * 0.5;

    float glints = smoothstep(0.16, 0.24, vElevation) * smoothstep(0.15, 0.75, depth);
    color = mix(color, uHorizonColor, glints * 0.4);

    float nearFade = smoothstep(0.0, 0.12, depth);

    gl_FragColor = vec4(color, uOpacity * nearFade);
  }
`;

export const OceanMaterial = shaderMaterial(
  {
    uTime: 0,
    uElevation: 1,
    uOpacity: 1,
    uDeepColor: new THREE.Color("#050a09"),
    uHorizonColor: new THREE.Color("#d9b978"),
  },
  vertexShader,
  fragmentShader
);

extend({ OceanMaterial });

declare module "@react-three/fiber" {
  interface ThreeElements {
    oceanMaterial: {
      ref?: React.Ref<THREE.ShaderMaterial>;
      transparent?: boolean;
      depthWrite?: boolean;
      side?: THREE.Side;
      uTime?: number;
      uElevation?: number;
      uOpacity?: number;
    };
  }
}
