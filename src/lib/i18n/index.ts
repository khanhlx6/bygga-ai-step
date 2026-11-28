"use client";

import { useCallback, useSyncExternalStore } from "react";
import { DICT } from "./dict";

/**
 * The site's two languages. English is what every page is written in; the
 * Vietnamese layer swaps the interface text for its dictionary line, so a
 * page never needs a second route or a server round trip.
 *
 * The choice is kept in localStorage ("bygga:lang"). Before anyone chooses,
 * a browser that speaks Vietnamese gets Vietnamese and everything else gets
 * English. The first render is always English so hydration matches the
 * server; the stored (or detected) language lands in the effect right after.
 */

export type Lang = "en" | "vi";

const KEY = "bygga:lang";

let lang: Lang = "en";
let read = false;
const listeners = new Set<() => void>();

function emit() {
  for (const fn of listeners) fn();
}

/** Vietnamese when the browser asks for it and nobody has chosen yet. */
function preferred(): Lang {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "vi" || saved === "en") return saved;
  } catch {
    /* storage blocked */
  }
  const nav = typeof navigator === "undefined" ? "" : navigator.language || "";
  return /^vi\b/i.test(nav) ? "vi" : "en";
}

export function getLang(): Lang {
  if (typeof window === "undefined") return "en";
  if (!read) {
    read = true;
    lang = preferred();
  }
  return lang;
}

export function setLang(next: Lang) {
  read = true;
  if (next === lang) return;
  lang = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* storage blocked */
  }
  if (typeof document !== "undefined") document.documentElement.lang = next;
  emit();
}

export function toggleLang() {
  setLang(getLang() === "vi" ? "en" : "vi");
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/** The language the page is in; re-renders on change. */
export function useLang(): Lang {
  return useSyncExternalStore(subscribe, getLang, () => "en" as Lang);
}

/** Fill {name} placeholders. A missing value leaves the placeholder alone, so a bad call is visible, not silent. */
export function fill(text: string, vars?: Record<string, string | number>) {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (vars[k] === undefined ? m : String(vars[k])));
}

/** One dictionary line in a given language. Unknown keys show their own key, so a typo is easy to spot. */
export function tr(key: string, vars?: Record<string, string | number>, at: Lang = "en"): string {
  const entry = DICT[key];
  if (!entry) return fill(key, vars);
  return fill(at === "vi" ? entry[1] : entry[0], vars);
}

/** Translation for the current language, from anywhere (not only inside a component). */
export function t(key: string, vars?: Record<string, string | number>): string {
  return tr(key, vars, getLang());
}

/** `const t = useT()` gives the component a translator that re-renders on language change. */
export function useT() {
  const l = useLang();
  return useCallback((key: string, vars?: Record<string, string | number>) => tr(key, vars, l), [l]);
}

/** Numbers as each language writes them: 1,171 in English, 1.171 in Vietnamese. */
export function fmtNum(n: number, at: Lang = getLang()): string {
  return n.toLocaleString(at === "vi" ? "vi-VN" : "en-US");
}
