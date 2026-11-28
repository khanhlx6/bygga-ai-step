"use client";

import { useT } from "@/lib/i18n";
import { GITHUB_URL } from "@/lib/site";

/**
 * The privacy page's words. The page itself stays server-rendered; only the
 * text follows the language switch, and a link sits inside its sentence.
 */
export default function PrivacyBody() {
  const t = useT();
  const block = (key: string) => {
    const parts = t(key).split(/<a>|<\/a>/);
    return parts.map((part, i) =>
      i === 1 ? (
        <a key={i} href={key.includes("others1") ? "https://www.together.ai/privacy" : key.includes("others2") ? "https://vercel.com/docs/analytics/privacy-policy" : key.includes("others3") ? "https://plausible.io/data-policy" : key.includes("others4") ? "https://upstash.com/trust/privacy.pdf" : `${GITHUB_URL}/issues`} target="_blank" rel="noreferrer">
          {part}
        </a>
      ) : (
        part
      ),
    );
  };
  return (
    <main className="legal">
      <h1>{t("privacy.title")}</h1>
      <p className="lead">{t("privacy.lead")}</p>

      <h2>{t("privacy.deviceH")}</h2>
      <ul>
        <li>{t("privacy.device1")}</li>
        <li>{t("privacy.device2")}</li>
        <li>{t("privacy.device3")}</li>
      </ul>
      <p>{t("privacy.device4")}</p>

      <h2>{t("privacy.serverH")}</h2>
      <ul>
        <li>{t("privacy.server1")}</li>
        <li>{t("privacy.server2")}</li>
        <li>{t("privacy.server3")}</li>
        <li>{t("privacy.server4")}</li>
        <li>{t("privacy.server5")}</li>
        <li>{t("privacy.server6")}</li>
      </ul>

      <h2>{t("privacy.othersH")}</h2>
      <ul>
        <li>
          <b>Together AI</b> (United States) {block("privacy.others1")}.
        </li>
        <li>
          <b>Vercel</b> {block("privacy.others2")}.
        </li>
        <li>
          <b>Plausible</b> (European Union) {block("privacy.others3")}.
        </li>
        <li>
          <b>Upstash</b> {block("privacy.others4")}.
        </li>
      </ul>

      <h2>{t("privacy.termsH")}</h2>
      <ul>
        <li>{t("privacy.terms1")}</li>
        <li>{t("privacy.terms2")}</li>
        <li>{t("privacy.terms3")}</li>
      </ul>

      <h2>{t("privacy.qH")}</h2>
      <p>{block("privacy.qBody")}</p>
    </main>
  );
}
