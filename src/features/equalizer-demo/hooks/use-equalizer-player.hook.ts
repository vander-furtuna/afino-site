"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { Song } from "../domain/song.entity";
import { EqualizerAudio, type EqualizerSettings } from "../infrastructure/equalizer-audio.client";

export type PlayerStatus = "paused" | "loading" | "playing" | "failed";

/** Toca a música escolhida com o ajuste atual. Nada é baixado nem tocado antes do primeiro clique. */
export function useEqualizerPlayer(song: Song, settings: EqualizerSettings) {
  const [status, setStatus] = useState<PlayerStatus>("paused");
  const [position, setPosition] = useState(0);
  const element = useRef<HTMLAudioElement | null>(null);
  const engine = useRef<EqualizerAudio | null>(null);

  useEffect(() => {
    engine.current?.apply(settings);
  }, [settings]);

  useEffect(
    () => () => {
      element.current?.pause();
      engine.current?.close();
      element.current = null;
      engine.current = null;
    },
    [],
  );

  const start = useCallback(async (audio: HTMLAudioElement) => {
    setStatus("loading");
    try {
      await engine.current?.resume();
      await audio.play();
    } catch (error) {
      // Trocar de música ou pausar no meio do carregamento interrompe o pedido anterior, e isso não é falha.
      if (!(error instanceof DOMException && error.name === "AbortError")) setStatus("failed");
    }
  }, []);

  const toggle = () => {
    if (status === "playing" || status === "loading") {
      element.current?.pause();
      setStatus("paused");
      return;
    }
    try {
      if (!element.current) {
        const audio = new Audio(song.src);
        audio.loop = true;
        audio.addEventListener("playing", () => setStatus("playing"));
        audio.addEventListener("waiting", () => setStatus("loading"));
        audio.addEventListener("timeupdate", () => setPosition(audio.currentTime));
        audio.addEventListener("error", () => setStatus("failed"));
        engine.current = new EqualizerAudio(audio, settings);
        element.current = audio;
      }
    } catch {
      setStatus("failed");
      return;
    }
    if (status === "failed") element.current.load();
    void start(element.current);
  };

  const change = (next: Song) => {
    setPosition(0);
    const audio = element.current;
    if (!audio) return;
    const wasOn = status !== "paused";
    audio.src = next.src;
    if (wasOn) void start(audio);
  };

  const seek = (seconds: number) => {
    setPosition(seconds);
    if (element.current) element.current.currentTime = seconds;
  };

  const readBass = useCallback(() => engine.current?.bassLevel() ?? 0, []);

  return { status, position, toggle, change, seek, readBass };
}
