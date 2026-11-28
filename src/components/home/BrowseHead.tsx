"use client";

import { getLang, useT } from "@/lib/i18n";
import { PRODUCT_COUNT } from "@/lib/search";
import { PRODUCTS } from "@/lib/catalog";

/** Numbers the way the chosen language writes them: 1,171 in English, 1.171 in Vietnamese. */
const fmt = (n: number) => n.toLocaleString(getLang() === "vi" ? "vi-VN" : "en-US");

/** The browse page's heading, in the page's language. */
export default function BrowseHead() {
  const t = useT();
  return (
    <header className="page-head">
      <h1>{t("browse.title")}</h1>
      <p className="lead">{t("browse.lead", { n: fmt(PRODUCT_COUNT), sizes: fmt(PRODUCTS.length) })}</p>
    </header>
  );
}
