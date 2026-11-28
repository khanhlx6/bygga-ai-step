"use client";

import { useEffect } from "react";
import { useLang } from "@/lib/i18n";

/** Keeps <html lang> honest: set in the browser once a language is chosen or detected. */
export default function LangSync() {
  const lang = useLang();
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}
