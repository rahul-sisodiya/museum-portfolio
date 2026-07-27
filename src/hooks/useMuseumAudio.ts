"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type OscillatorSet = {
  context: AudioContext;
  ambience: GainNode;
  echo: DelayNode;
};

const AMBIENCE_GAIN = 0.035;
const MUTED_GAIN = 0;

export function useMuseumAudio() {
  const [muted, setMuted] = useState(true);
  const mutedRef = useRef(true);
  const audioRef = useRef<OscillatorSet | null>(null);
  const footstepTimeoutsRef = useRef<number[]>([]);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  const clearFootstepTimeouts = useCallback(() => {
    footstepTimeoutsRef.current.forEach((id) => window.clearTimeout(id));
    footstepTimeoutsRef.current = [];
  }, []);

  const ensureContext = useCallback((): OscillatorSet | null => {
    if (audioRef.current) return audioRef.current;

    try {
      const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextConstructor) return null;

      const context = new AudioContextConstructor();
      const ambience = context.createGain();
      const echo = context.createDelay(1.2);
      const filter = context.createBiquadFilter();
      const tone = context.createOscillator();

      filter.type = "lowpass";
      filter.frequency.value = 420;
      tone.type = "sine";
      tone.frequency.value = 72;
      ambience.gain.value = mutedRef.current ? MUTED_GAIN : AMBIENCE_GAIN;
      echo.delayTime.value = 0.18;

      tone.connect(filter);
      filter.connect(echo);
      echo.connect(ambience);
      ambience.connect(context.destination);
      tone.start();

      audioRef.current = { context, ambience, echo };
      return audioRef.current;
    } catch (error) {
      console.warn("[useMuseumAudio] Failed to initialize AudioContext:", error);
      return null;
    }
  }, []);

  const toggle = useCallback(async () => {
    const audio = ensureContext();
    if (!audio) {
      setMuted((prev) => !prev);
      return;
    }
    try {
      if (audio.context.state === "suspended") {
        await audio.context.resume();
      }
      const nextMuted = !mutedRef.current;
      mutedRef.current = nextMuted;
      setMuted(nextMuted);
      audio.ambience.gain.setTargetAtTime(nextMuted ? MUTED_GAIN : AMBIENCE_GAIN, audio.context.currentTime, 0.2);
    } catch (error) {
      console.warn("[useMuseumAudio] Toggle failed:", error);
    }
  }, [ensureContext]);

  const playDoor = useCallback(() => {
    if (mutedRef.current) return;
    const audio = ensureContext();
    if (!audio) return;
    try {
      const now = audio.context.currentTime;
      const oscillator = audio.context.createOscillator();
      const gain = audio.context.createGain();
      oscillator.type = "sawtooth";
      oscillator.frequency.setValueAtTime(82, now);
      oscillator.frequency.exponentialRampToValueAtTime(34, now + 1.4);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.12, now + 0.18);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.65);
      oscillator.connect(gain);
      gain.connect(audio.echo);
      oscillator.start(now);
      oscillator.stop(now + 1.7);
      oscillator.onended = () => {
        oscillator.disconnect();
        gain.disconnect();
      };
    } catch (error) {
      console.warn("[useMuseumAudio] playDoor failed:", error);
    }
  }, [ensureContext]);

  const playFootsteps = useCallback(
    (duration: number) => {
      if (mutedRef.current) return;
      const audio = ensureContext();
      if (!audio) return;

      clearFootstepTimeouts();
      const endTime = performance.now() + duration;
      let cancelled = false;

      const step = () => {
        if (cancelled || performance.now() > endTime || mutedRef.current) return;
        try {
          const buffer = audio.context.createBuffer(1, Math.floor(audio.context.sampleRate * 0.06), audio.context.sampleRate);
          const data = buffer.getChannelData(0);
          const dataLen = data.length;
          for (let index = 0; index < dataLen; index += 1) {
            data[index] = (Math.random() * 2 - 1) * (1 - index / dataLen);
          }
          const source = audio.context.createBufferSource();
          const gain = audio.context.createGain();
          gain.gain.value = 0.055;
          source.buffer = buffer;
          source.connect(gain);
          gain.connect(audio.echo);
          source.start();
          source.onended = () => {
            source.disconnect();
            gain.disconnect();
          };
        } catch (error) {
          console.warn("[useMuseumAudio] Footstep step failed:", error);
          return;
        }
        const timeoutId = window.setTimeout(step, 560 + Math.random() * 110);
        footstepTimeoutsRef.current.push(timeoutId);
      };
      step();

      const cancelTimeoutId = window.setTimeout(() => {
        cancelled = true;
      }, duration + 2000);
      footstepTimeoutsRef.current.push(cancelTimeoutId);
    },
    [ensureContext, clearFootstepTimeouts],
  );

  useEffect(() => {
    return () => {
      clearFootstepTimeouts();
      try {
        audioRef.current?.context.close();
      } catch (error) {
        console.warn("[useMuseumAudio] Context close failed:", error);
      }
      audioRef.current = null;
    };
  }, [clearFootstepTimeouts]);

  return { muted, toggle, playDoor, playFootsteps };
}
