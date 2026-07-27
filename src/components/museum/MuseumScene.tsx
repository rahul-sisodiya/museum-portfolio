"use client";

import { Canvas } from "@react-three/fiber";
import { Component, ErrorInfo, ReactNode, Suspense, useEffect } from "react";

import { CameraController } from "@/components/museum/camera/CameraController";
import { MuseumEnvironment } from "@/components/museum/environment/MuseumEnvironment";
import { MuseumLighting } from "@/components/museum/lighting/MuseumLighting";
import { DustParticles } from "@/components/museum/particles/DustParticles";

type MuseumSceneProps = {
  hasEntered: boolean;
  audioEnabled: boolean;
};

type SceneErrorBoundaryState = {
  hasError: boolean;
};

class SceneErrorBoundary extends Component<{ children: ReactNode }, SceneErrorBoundaryState> {
  state: SceneErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): SceneErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error("[MuseumScene] WebGL/Three.js error:", error, errorInfo);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          className="museum-canvas"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontFamily: "Georgia, serif",
            fontSize: 18,
            textAlign: "center",
            padding: 24,
          }}
        >
          <div>
          <h2 style={{ fontSize: 28, marginBottom: 12 }}>The Museum is Temporarily Offline</h2>
          <p style={{ opacity: 0.85 }}>
            Your browser may not fully support WebGL.<br />
            Please try a modern browser like Chrome, Firefox, or Edge.
          </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function useWebGLCheck(): boolean {
  let supported = true;
  if (typeof window !== "undefined" && typeof document !== "undefined") {
    try {
      const canvas = document.createElement("canvas");
      supported = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
      );
    } catch {
      supported = false;
    }
  }
  return supported;
}

export function MuseumScene({ hasEntered, audioEnabled }: MuseumSceneProps) {
  const webglSupported = useWebGLCheck();

  useEffect(() => {
    const onUnload = (): void => {
      if (typeof window !== "undefined") {
        window.removeEventListener("error", onError);
      }
    };
    const onError = (event: ErrorEvent): void => {
      if (event.message && /webgl|context|webgl2/i.test(event.message)) {
        console.warn("[MuseumScene] WebGL error detected:", event.message);
      }
    };
    if (typeof window !== "undefined") {
      window.addEventListener("error", onError);
    }
    return onUnload;
  }, []);

  if (!webglSupported) {
    return (
      <div
        className="museum-canvas"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontFamily: "Georgia, serif",
          fontSize: 18,
          textAlign: "center",
          padding: 24,
        }}
      >
        <div>
          <h2 style={{ fontSize: 28, marginBottom: 12 }}>WebGL Not Available</h2>
          <p style={{ opacity: 0.85 }}>
            This museum experience requires WebGL.<br />
            Please enable hardware acceleration or use a modern browser.
          </p>
        </div>
      </div>
    );
  }

  return (
    <SceneErrorBoundary>
      <Canvas
        className="museum-canvas"
        camera={{ position: [0, 2.2, 14], fov: 45, near: 0.1, far: 90 }}
        dpr={[1, 1.6]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
        }}
        shadows
        onCreated={({ gl }) => {
          gl.setClearColor("#cfc3b1");
        }}
      >
        <color attach="background" args={["#cfc3b1"]} />
        <fog attach="fog" args={["#c8b99f", 16, 58]} />
        <Suspense fallback={null}>
          <MuseumLighting />
          <MuseumEnvironment hasEntered={hasEntered} />
          <DustParticles audioEnabled={audioEnabled} />
          <CameraController hasEntered={hasEntered} />
        </Suspense>
      </Canvas>
    </SceneErrorBoundary>
  );
}
