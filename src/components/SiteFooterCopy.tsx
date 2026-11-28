"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n";
import { GITHUB_URL, SCAN_ENABLED } from "@/lib/site";
import { IArrowOut } from "./art/Icons";
import { TogetherWordmark } from "./art/Together";

const x = (handle: string) => `https://x.com/${handle}`;

/** The footer's words in the page's language. The logo and the drawn crew come in from the server. */
export default function SiteFooterCopy({
  logo,
  crew,
  crewLinks,
}: {
  logo: React.ReactNode;
  crew: React.ReactNode;
  crewLinks: { name: string; handle: string }[];
}) {
  const t = useT();
  const [a, b] = crewLinks;
  return (
    <>
      <div className="foot-card">
        <div className="foot-brand">
          {logo}
          <p>{t("footer.tagline")}</p>
        </div>

        <nav className="foot-cols" aria-label={t("footer.project")}>
          <div>
            <h2>{t("footer.build")}</h2>
            <Link href="/browse">{t("footer.allGuides")}</Link>
            <Link href="/builds">{t("footer.workshop")}</Link>
            {SCAN_ENABLED && <Link href="/scan">{t("footer.scan")}</Link>}
          </div>
          <div>
            <h2>{t("footer.project")}</h2>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              {t("footer.source")} <IArrowOut size={14} />
            </a>
            <a href="https://togetherai.link/" target="_blank" rel="noreferrer">
              Together AI <IArrowOut size={14} />
            </a>
            <Link href="/privacy">{t("footer.privacy")}</Link>
          </div>
        </nav>

        <div className="foot-credit">
          {crew}
          <p className="foot-credit-text">
            {t("footer.builtBy1")}
            <a href={x(a.handle)} target="_blank" rel="noreferrer">
              {a.name}
            </a>
            {t("footer.builtBy2")}
            <a href={x(b.handle)} target="_blank" rel="noreferrer">
              {b.name}
            </a>
          </p>
        </div>
      </div>

      <div className="foot-base">
        <p>{t("footer.disclaimer")}</p>
        <a className="foot-powered" href="https://togetherai.link/" target="_blank" rel="noreferrer">
          <span>{t("footer.poweredBy")}</span>
          <TogetherWordmark height={19} className="tg-word" />
        </a>
      </div>
    </>
  );
}
