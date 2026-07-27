"use client";

import dynamic from "next/dynamic";
import { KeyboardEvent, useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { useMuseumAudio } from "@/hooks/useMuseumAudio";

const MuseumScene = dynamic(
  () => import("@/components/museum/MuseumScene").then((mod) => mod.MuseumScene),
  {
    ssr: false,
    loading: () => <div className="museum-canvas" />,
  },
);

export function MuseumExperience() {
  const [hasEntered, setHasEntered] = useState(false);
  const audio = useMuseumAudio();

  const enterMuseum = useCallback(() => {
    if (hasEntered) return;
    setHasEntered(true);
    audio.playDoor();
    audio.playFootsteps(5200);
  }, [audio, hasEntered]);

  useEffect(() => {
    if (hasEntered) return;
    const onKey = (event: globalThis.KeyboardEvent): void => {
      if (event.key === "Enter" || event.key === " ") {
        const target = event.target as HTMLElement | null;
        if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
          return;
        }
        event.preventDefault();
        enterMuseum();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hasEntered, enterMuseum]);

  const onEnterButtonKey = (event: KeyboardEvent<HTMLButtonElement>): void => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      enterMuseum();
    }
  };

  return (
    <main className="museum-shell">
      <MuseumScene hasEntered={hasEntered} audioEnabled={!audio.muted} />
      <div className="museum-overlay" aria-hidden />

      <section className="museum-header" role="banner">
        <div>
          <p className="museum-kicker">Foundation Wing</p>
          <h1 className="museum-title">The Museum of Rahul Singh</h1>
        </div>

        <Button
          aria-label={audio.muted ? "Enable museum audio" : "Mute museum audio"}
          aria-pressed={!audio.muted}
          size="icon"
          variant="ghost"
          onClick={audio.toggle}
        >
          {audio.muted ? "OFF" : "ON"}
        </Button>
      </section>

      {!hasEntered ? (
        <div className="museum-entry" role="region" aria-label="Museum entry">
          <p>
            The galleries are empty. The architecture is waiting for its first
            artifacts.
          </p>
          <Button
            onClick={enterMuseum}
            onKeyDown={onEnterButtonKey}
            aria-label="Enter Museum. Press Enter or Space to enter."
          >
            Enter Museum
          </Button>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", marginTop: 4 }}>
            Tip: press Enter or Space
          </p>
        </div>
      ) : null}
    </main>
  );
}
