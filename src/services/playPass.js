import { useSyncExternalStore } from "react";

/**
 * A play pass is handed out when a player pays for a game. It lasts for that
 * one play: a page refresh keeps it, leaving the game or finishing ends it.
 * Passes are stored by game, so buying the next game never locks the current
 * one while the next page is still loading.
 */
const KEY = "klera-play-passes";
const listeners = new Set();

const readSaved = () => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) ?? {};
  } catch {
    return {};
  }
};

const save = (passes) => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(passes));
  } catch {
    // Private browsing can block storage. The pass still works until a refresh.
  }
};

let passes = readSaved();
let plays = 0;

const setPasses = (next) => {
  passes = next;
  save(next);
  listeners.forEach((listener) => listener());
};

export const grantPass = (slug, uid) => {
  plays += 1;
  setPasses({ ...passes, [slug]: { uid, id: `${Date.now()}-${plays}` } });
};

/** The play is over: keep the result on screen, but a refresh needs new coins. */
export const finishPlay = (slug) => {
  const saved = readSaved();
  delete saved[slug];
  save(saved);
};

/** Ends every pass except the one for the game the player is on. */
export const clearPassOutside = (pathname) => {
  const kept = Object.entries(passes).filter(
    ([slug]) => pathname === `/games/${slug}`
  );
  if (kept.length !== Object.keys(passes).length) {
    setPasses(Object.fromEntries(kept));
  }
};

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const usePlayPass = (slug, uid) => {
  const pass = useSyncExternalStore(subscribe, () => passes)[slug];
  return pass && uid && pass.uid === uid ? pass : null;
};
