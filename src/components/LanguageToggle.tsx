"use client";

import { useLang, useT, toggleLang } from "@/lib/i18n";

/**
 * The English / Tiếng Việt switch. It sits in the site header, on the guide's
 * top bar, and in the thin shell the guide shows while loading: one control,
 * two states, and the choice is remembered for the next visit.
 *
 * Two letters on a track, with the chosen one lifted; the whole thing is one
 * button, so it reads as a switch to a screen reader and a thumb alike.
 */
export default function LanguageToggle({ compact }: { compact?: boolean }) {
  const lang = useLang();
  const t = useT();
  const label = lang === "vi" ? t("lang.toEn") : t("lang.toVi");
  return (
    <button type="button" className={"lang" + (compact ? " compact" : "")} onClick={toggleLang} aria-label={label} title={label}>
      <span className={"lang-opt" + (lang === "en" ? " on" : "")}>EN</span>
      <span className={"lang-opt" + (lang === "vi" ? " on" : "")}>VI</span>
    </button>
  );
}
