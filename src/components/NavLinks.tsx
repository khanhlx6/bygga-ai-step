"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { listProgress } from "@/lib/store";
import { useMounted } from "@/lib/useMounted";
import { useT } from "@/lib/i18n";

const LINKS = [
  { href: "/browse", key: "nav.browse" },
  { href: "/builds", key: "nav.workshop" },
];

export default function NavLinks() {
  const t = useT();
  const path = usePathname();
  const mounted = useMounted();
  const builds = useMemo(() => (mounted ? listProgress().filter((p) => p.phase !== "cover").length : 0), [mounted]);
  return (
    <nav className="site-nav" aria-label={t("nav.main")}>
      {LINKS.map((l) => {
        const on = path === l.href;
        return (
          <Link key={l.href} href={l.href} className={"nav-link" + (on ? " on" : "")} aria-current={on ? "page" : undefined}>
            {t(l.key)}
            {l.href === "/builds" && builds > 0 && <span className="nav-count">{builds}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

/** "Star", and the count in the label a screen reader reads out. */
export function StarLabel({ stars }: { stars: number | null }) {
  const t = useT();
  return (
    <span className="gh-label" aria-label={stars === null ? t("nav.starAria") : t("nav.starCountAria", { n: stars })}>
      {t("nav.star")}
    </span>
  );
}
