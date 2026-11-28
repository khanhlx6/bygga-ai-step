"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n";

/** The 404 page's words. */
export function LostCopy() {
  const t = useT();
  return (
    <>
      <h1>{t("lost.title")}</h1>
      <p className="lead">{t("lost.lead")}</p>
    </>
  );
}

export function LostAll() {
  const t = useT();
  return (
    <Link href="/browse" className="sec-link">
      {t("lost.allGuides")}
    </Link>
  );
}
