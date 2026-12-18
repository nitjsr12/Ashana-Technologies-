"use client";

import { useSyncExternalStore } from "react";

type MotionPreferenceSnapshot = {
  reducedMotion: boolean;
  finePointer: boolean;
  isNarrow: boolean;
  premiumMotion: boolean;
  enableLenis: boolean;
  enableCustomCursor: boolean;
  enableHeavyWebGL: boolean;
};

const SERVER_SNAPSHOT: MotionPreferenceSnapshot = {
  reducedMotion: true,
  finePointer: false,
  isNarrow: true,
  premiumMotion: false,
  enableLenis: false,
  enableCustomCursor: false,
  enableHeavyWebGL: false,
};

function getServerSnapshot(): MotionPreferenceSnapshot {
  return SERVER_SNAPSHOT;
}

let clientSnapshot: MotionPreferenceSnapshot = SERVER_SNAPSHOT;

function readMotionPreference(): MotionPreferenceSnapshot {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const isNarrow = window.matchMedia("(max-width: 1023px)").matches;
  const premiumMotion = !reducedMotion;
  return {
    reducedMotion,
    finePointer,
    isNarrow,
    premiumMotion,
    enableLenis: premiumMotion,
    enableCustomCursor: premiumMotion && finePointer && !isNarrow,
    enableHeavyWebGL: premiumMotion && !isNarrow,
  };
}

function snapshotsEqual(
  a: MotionPreferenceSnapshot,
  b: MotionPreferenceSnapshot,
): boolean {
  return (
    a.reducedMotion === b.reducedMotion &&
    a.finePointer === b.finePointer &&
    a.isNarrow === b.isNarrow &&
    a.premiumMotion === b.premiumMotion &&
    a.enableLenis === b.enableLenis &&
    a.enableCustomCursor === b.enableCustomCursor &&
    a.enableHeavyWebGL === b.enableHeavyWebGL
  );
}

function getSnapshot(): MotionPreferenceSnapshot {
  const next = readMotionPreference();
  if (snapshotsEqual(clientSnapshot, next)) {
    return clientSnapshot;
  }
  clientSnapshot = next;
  return clientSnapshot;
}

function subscribe(callback: () => void) {
  const media = [
    window.matchMedia("(prefers-reduced-motion: reduce)"),
    window.matchMedia("(pointer: fine)"),
    window.matchMedia("(max-width: 1023px)"),
  ];
  for (const mq of media) {
    mq.addEventListener("change", callback);
  }
  return () => {
    for (const mq of media) {
      mq.removeEventListener("change", callback);
    }
  };
}

export function useMotionPreference() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}