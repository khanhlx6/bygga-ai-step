"use client";

import Link from "next/link";
import { getLang, useT } from "@/lib/i18n";
import { PRODUCT_COUNT } from "@/lib/search";
import { Figure } from "../art/Figure";
import { ToolArt } from "../art/Tools";
import { HwArt } from "../art/Hardware";
import { IArrowOut, IArrowRight, IScan } from "../art/Icons";
import Rich from "../Rich";
import { TogetherMark } from "../art/Together";

/**
 * The home page's words in the language picked in the header. The page itself
 * stays a server component (it reads the star count): only the parts that say
 * something are client components, so the drawings and layout stay put.
 */

export function TgPill() {
  const t = useT();
  return (
    <a className="tg-pill" href="https://togetherai.link/" target="_blank" rel="noreferrer">
      <span className="tg-badge">
        <TogetherMark size={16} />
      </span>
      <span className="tg-text">
        <Rich text={t("home.poweredBy")} />
      </span>
      <IArrowOut size={14} className="tg-go" />
    </a>
  );
}

export function HeroTitle() {
  const t = useT();
  const [first, second] = t("home.title").split("<br/>");
  return (
    <h1>
      {first}
      <br />
      {second}
    </h1>
  );
}

export function HeroLead() {
  return <p className="lead">{useT()("home.lead")}</p>;
}

export function TryLabel() {
  return <span>{useT()("common.try")}</span>;
}

export function ScanLink() {
  const t = useT();
  return (
    <Link href="/scan" className="scan-link">
      <IScan size={17} />
      <span>
        <Rich text={t("home.notFromIkea")} />
      </span>
    </Link>
  );
}

export function HowItWorks() {
  const t = useT();
  return (
    <section className="how" id="how">
      <h2 className="sec-title">{t("home.how")}</h2>
      <ol className="how-steps">
        <li>
          <span className="how-n">1</span>
          <div className="how-art">
            <svg viewBox="0 0 220 150" width="220" height="150" aria-hidden="true">
              <path d="M30 60 L110 84 L190 60 L190 128 L110 150 L30 128 Z" fill="#fff" stroke="var(--ink)" strokeWidth="2.4" strokeLinejoin="round" />
              <path d="M110 84 V150" stroke="var(--ink)" strokeWidth="2.2" />
              <path d="M30 60 L110 38 L190 60" fill="#f2f0eb" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
              <g transform="translate(122 98) skewY(-15)">
                <rect x="0" y="0" width="56" height="26" rx="3" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2" />
                <text x="28" y="18" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--ink)" fontFamily="var(--font)">
                  KALLAX
                </text>
              </g>
            </svg>
            <span className="how-fig">
              <Figure pose="point" size={84} />
            </span>
          </div>
          <h3>{t("home.how1.title")}</h3>
          <p>{t("home.how1.body")}</p>
        </li>
        <li>
          <span className="how-n">2</span>
          <div className="how-art tools">
            <span style={{ transform: "rotate(-10deg)" }}>
              <ToolArt id="screwdriver" size={82} />
            </span>
            <span style={{ transform: "translateY(-10px)" }}>
              <ToolArt id="hammer" size={88} />
            </span>
            <span style={{ transform: "rotate(8deg)" }}>
              <ToolArt id="allen" size={72} />
            </span>
            <span className="how-hw">
              <HwArt kind="dowel" len={30} dia={8} fit={44} />
              <b>8&times;</b>
            </span>
          </div>
          <h3>{t("home.how2.title")}</h3>
          <p>{t("home.how2.body")}</p>
        </li>
        <li>
          <span className="how-n">3</span>
          <div className="how-art step">
            <svg viewBox="0 0 200 140" width="200" height="140" aria-hidden="true">
              <path d="M30 96 L120 120 L176 96 L86 72 Z" fill="#fff" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M30 96 V104 L120 128 V120 M120 128 L176 104 V96" fill="none" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
              <g className="how-drop">
                <path d="M92 18 L104 22 L104 82 L92 78 Z" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
                <path d="M104 22 L150 8 L150 68 L104 82" fill="#fff" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
                <path d="M92 18 L138 4 L150 8" fill="none" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
              </g>
              <path d="M70 26 v26 h-7 l11 13 l11 -13 h-7 v-26 z" fill="var(--ink)" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </div>
          <h3>{t("home.how3.title")}</h3>
          <p>{t("home.how3.body")}</p>
        </li>
      </ol>
    </section>
  );
}

export function PopularHead() {
  const t = useT();
  const count = PRODUCT_COUNT.toLocaleString(getLang() === "vi" ? "vi-VN" : "en-US");
  return (
    <div className="sec-head">
      <h2 className="sec-title">{t("home.popular")}</h2>
      <Link href="/browse" className="sec-link">
        {t("home.allProducts", { n: count })} <IArrowRight size={15} />
      </Link>
    </div>
  );
}
