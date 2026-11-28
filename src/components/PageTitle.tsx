"use client";

import { useEffect } from "react";
import { useT } from "@/lib/i18n";

/**
 * A page's tab title, in the chosen language. The page itself is server
 * rendered with its English title for search engines and link previews; this
 * swaps it for the person reading once a language is known. The guide sets
 * its own titles (they follow the step), so only the calm pages use this.
 */
export default function PageTitle({ k }: { k: "doc.browse" | "doc.workshop" | "doc.privacy" | "doc.lost" }) {
  const t = useT();
  useEffect(() => {
    document.title = t(k);
  }, [t, k]);
  return null;
}
