"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { useCookieConsent } from "@/components/ncoga/use-cookie-consent";

const videoId = "izmN42dVWBM";
const playerOrigin = "https://www.youtube-nocookie.com";

function subscribeToMotion(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function motionAllowsAutoplay() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeToOrigin() {
  return () => {};
}

function readPageOrigin() {
  return window.location.origin;
}

function filmSrc(pageOrigin: string) {
  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    playsinline: "1",
    controls: "0",
    rel: "0",
    modestbranding: "1",
    iv_load_policy: "3",
    disablekb: "1",
    fs: "0",
    enablejsapi: "1",
    origin: pageOrigin,
  });
  return `${playerOrigin}/embed/${videoId}?${params}`;
}

function postCommand(
  frame: HTMLIFrameElement,
  func: string,
  args: unknown[] = [],
) {
  frame.contentWindow?.postMessage(
    JSON.stringify({ event: "command", func, args }),
    playerOrigin,
  );
}

function isPlayingState(info: unknown) {
  if (info === 1 || info === "1") return true;
  if (!info || typeof info !== "object" || !("playerState" in info)) {
    return false;
  }
  const state = info.playerState;
  return state === 1 || state === "1";
}

function YayFilmStill() {
  return (
    <svg
      className="ncoga-yay-film-still"
      viewBox="0 0 640 400"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Film paused"
    >
      <rect width="640" height="400" fill="var(--ncoga-heritage)" />
      <rect width="28" height="400" fill="var(--ncoga-gold)" />
      <rect x="28" width="42" height="400" fill="var(--ncoga-red)" />
      <rect x="70" width="22" height="400" fill="var(--ncoga-forest)" />
      <rect
        x="470"
        y="248"
        width="128"
        height="112"
        fill="var(--ncoga-forest)"
      />
      <rect x="492" y="270" width="84" height="18" fill="var(--ncoga-gold)" />
    </svg>
  );
}

export function NcogaYayHeroFilm() {
  const motionAllows = useSyncExternalStore(
    subscribeToMotion,
    motionAllowsAutoplay,
    () => false,
  );
  const pageOrigin = useSyncExternalStore(
    subscribeToOrigin,
    readPageOrigin,
    () => "",
  );
  const consent = useCookieConsent();
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [userChoice, setUserChoice] = useState<"auto" | "play" | "pause">(
    "auto",
  );
  const [started, setStarted] = useState(false);
  const canEmbed = consent === "accepted";
  const playing =
    canEmbed &&
    (userChoice === "play" || (userChoice === "auto" && motionAllows));

  useEffect(() => {
    if (!playing) return;

    function onMessage(event: MessageEvent) {
      if (event.origin !== playerOrigin) return;
      if (event.source !== frameRef.current?.contentWindow) return;
      let data: unknown = event.data;
      if (typeof data === "string") {
        try {
          data = JSON.parse(data) as unknown;
        } catch {
          return;
        }
      }
      if (!data || typeof data !== "object" || !("event" in data)) return;
      const message = data as { event?: unknown; info?: unknown };
      const frame = frameRef.current;
      if (message.event === "onReady" && frame) {
        postCommand(frame, "mute");
        postCommand(frame, "playVideo");
        postCommand(frame, "unloadModule", ["captions"]);
      }
      if (
        (message.event === "onStateChange" ||
          message.event === "infoDelivery") &&
        isPlayingState(message.info)
      ) {
        setStarted(true);
      }
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [playing]);

  function onFrameLoad() {
    const frame = frameRef.current;
    if (!frame?.contentWindow) return;
    frame.contentWindow.postMessage(
      JSON.stringify({ event: "listening", id: "ncoga-yay-film" }),
      playerOrigin,
    );
  }

  function onControlClick() {
    if (started) {
      setStarted(false);
      setUserChoice("pause");
      return;
    }
    setUserChoice("play");
    const frame = frameRef.current;
    if (!frame) return;
    postCommand(frame, "mute");
    postCommand(frame, "playVideo");
  }

  return (
    <>
      <div
        className="ncoga-yay-film"
        data-awaiting-playback={playing && !started ? "" : undefined}
      >
        <div className="ncoga-yay-film-frame">
          {playing && pageOrigin ? (
            <iframe
              ref={frameRef}
              id="ncoga-yay-film"
              src={filmSrc(pageOrigin)}
              title="NCOGA Young Adult and Youth film"
              // WebKit raises a page error if the player checks Fullscreen
              // and this frame has not been granted it.
              allow="autoplay; encrypted-media; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={onFrameLoad}
            />
          ) : (
            <YayFilmStill />
          )}
        </div>
      </div>
      {canEmbed ? (
        <button
          type="button"
          className="ncoga-yay-film-control"
          onClick={onControlClick}
        >
          {started ? "Pause" : "Play"}
        </button>
      ) : null}
    </>
  );
}
