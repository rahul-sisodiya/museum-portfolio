"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { MathUtils, Vector3 } from "three";

type CameraControllerProps = {
  hasEntered: boolean;
};

const outsidePosition = new Vector3(0, 2.15, 14);
const thresholdPosition = new Vector3(0, 2.05, 8.4);
const lobbyPosition = new Vector3(0, 2.0, 2.1);
const corridorPosition = new Vector3(0, 2.05, -9.8);

export function CameraController({ hasEntered }: CameraControllerProps) {
  const { camera } = useThree();
  const entranceProgress = useRef(0);
  const scrollProgress = useRef(0);
  const scrollTarget = useRef(0);
  const parallaxX = useRef(0);
  const baseRef = useRef(new Vector3());
  const lookTargetRef = useRef(new Vector3());

  useEffect(() => {
    const onWheel = (event: WheelEvent) => {
      if (!hasEntered) return;
      scrollTarget.current = MathUtils.clamp(scrollTarget.current + event.deltaY * 0.00034, 0, 1);
    };

    const onPointerMove = (event: PointerEvent) => {
      const x = event.clientX / window.innerWidth - 0.5;
      parallaxX.current = x;
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [hasEntered]);

  useFrame(({ clock }, delta) => {
    const entranceTarget = hasEntered ? 1 : 0;
    entranceProgress.current += (entranceTarget - entranceProgress.current) * Math.min(delta * 0.72, 1);

    scrollProgress.current = MathUtils.damp(
      scrollProgress.current,
      scrollTarget.current,
      2.2,
      delta,
    );

    const entrance = entranceProgress.current * entranceProgress.current * (3 - 2 * entranceProgress.current);

    const base = baseRef.current.copy(outsidePosition).lerp(thresholdPosition, Math.min(entrance * 1.35, 1));
    if (entrance > 0.68) {
      const insideProgress = (entrance - 0.68) / 0.32;
      base.lerp(lobbyPosition, insideProgress);
    }

    if (entrance >= 0.99) {
      base.lerp(corridorPosition, scrollProgress.current);
    }

    const bob = hasEntered ? Math.sin(clock.elapsedTime * 2.1) * 0.035 : 0;
    const swayBase = hasEntered ? Math.sin(clock.elapsedTime * 0.85) * 0.045 : 0;
    const parallaxOffset = parallaxX.current * 0.35;
    const sway = swayBase + parallaxOffset;

    camera.position.x = MathUtils.damp(camera.position.x, base.x + sway, 4.2, delta);
    camera.position.y = MathUtils.damp(camera.position.y, base.y + bob, 4.2, delta);
    camera.position.z = MathUtils.damp(camera.position.z, base.z, 4.2, delta);

    const lookTarget = lookTargetRef.current;
    lookTarget.set(sway * 1.8, 2.05, entrance >= 0.99 ? -12 : -2);
    camera.lookAt(lookTarget);
  });

  return null;
}
