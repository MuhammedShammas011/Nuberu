'use client';

import { useEffect, useRef } from 'react';
import Script from 'next/script';

interface ModelViewer3DProps {
  /** Path to the GLB / GLTF file inside /public (e.g. "/assets/model.glb") */
  src: string;
  alt?: string;
  className?: string;
  cameraOrbit?: string;
  cameraTarget?: string;
  fieldOfView?: string;
  rotationPerSecond?: string;
  autoRotateDelay?: string;
  shadowIntensity?: string;
  shadowSoftness?: string;
  exposure?: string;
  style?: React.CSSProperties;
  /**
   * When true, the model stops spinning. It sweeps into view on load,
   * then the camera orbit follows the pointer with eased motion.
   */
  pointerOrbit?: boolean;
}

const BASE_YAW = 0;
const BASE_PITCH = 75;
const RADIUS = '105%';
const INTRO_MS = 2400;
const INTRO_OFFSET_DEG = -45;
const MAX_YAW = 26;
const MAX_PITCH = 10;

export default function ModelViewer3D({
  src,
  alt = 'Interactive 3D model',
  className = '',
  cameraOrbit = '0deg 75deg auto',
  cameraTarget,
  fieldOfView,
  rotationPerSecond = '10deg',
  autoRotateDelay = '1200',
  shadowIntensity = '0.7',
  shadowSoftness = '0.7',
  exposure = '1.08',
  style,
  pointerOrbit = false,
}: ModelViewer3DProps) {
  const viewerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = viewerRef.current;
    if (!pointerOrbit || !el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let target = { yaw: 0, pitch: 0 };
    let current = { yaw: 0, pitch: 0 };
    let frame = 0;
    const start = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      target = {
        yaw: Math.max(-1, Math.min(1, nx)) * MAX_YAW,
        pitch: Math.max(-1, Math.min(1, ny)) * MAX_PITCH,
      };
    };

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / INTRO_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      const introYaw = (1 - eased) * INTRO_OFFSET_DEG;

      current = {
        yaw: current.yaw + (target.yaw - current.yaw) * 0.05,
        pitch: current.pitch + (target.pitch - current.pitch) * 0.05,
      };

      el.setAttribute(
        'camera-orbit',
        `${(BASE_YAW + current.yaw + introYaw).toFixed(2)}deg ${(BASE_PITCH - current.pitch).toFixed(2)}deg ${RADIUS}`,
      );
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(frame);
    };
  }, [pointerOrbit]);

  const spinProps = pointerOrbit
    ? {}
    : { 'auto-rotate': 'true', 'auto-rotate-delay': autoRotateDelay, 'rotation-per-second': rotationPerSecond };

  return (
    <>
      {/* Load @google/model-viewer module */}
      <Script
        src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"
        type="module"
        strategy="lazyOnload"
      />

      {/* @ts-ignore – model-viewer custom element */}
      <model-viewer
        ref={viewerRef}
        src={src}
        alt={alt}
        camera-controls="true"
        touch-action="pan-y"
        {...spinProps}
        shadow-intensity={shadowIntensity}
        shadow-softness={shadowSoftness}
        exposure={exposure}
        environment-image="neutral"
        camera-orbit={pointerOrbit ? `${BASE_YAW + INTRO_OFFSET_DEG}deg ${BASE_PITCH}deg ${RADIUS}` : cameraOrbit}
        camera-target={cameraTarget}
        field-of-view={fieldOfView}
        interaction-prompt="auto"
        class={`w-full h-full block ${className}`}
        style={{
          background: 'transparent',
          '--poster-color': 'transparent',
          ...style,
        }}
      />
    </>
  );
}
