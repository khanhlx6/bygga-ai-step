"use client";

import Link from "next/link";
import { spellOut } from "@/lib/shorthand";
import type { Plan } from "@/lib/types";
import { buildMinutes, type Progress } from "@/lib/store";
import { floorSpace, totals } from "@/lib/plan/contents";
import { IArrowRight, IBox, ICheck, IClock, IExternal, IPeople, IPerson, IPrint, IRuler, ISparkle, IWrench } from "../art/Icons";
import { Dots } from "./ui";
import { SCAN_ENABLED } from "@/lib/site";
import { tr, useT } from "@/lib/i18n";
import Rich from "../Rich";

export default function CoverPanel({
  plan,
  via,
  resume,
  built,
  onStart,
  onResume,
  onReview,
  onOwnSteps,
}: {
  plan: Plan;
  via: "catalog" | "ai" | "guess" | "scan";
  resume: Progress | null;
  /** Finished at least once on this device. */
  built?: { at: number; ms?: number; full?: boolean } | null;
  onStart: () => void;
  onResume: () => void;
  onReview: () => void;
  /** A typical build stands in for this product: a key gets it worked out properly. */
  onOwnSteps?: { text: string; act: () => void };
}) {
  const web = useT();
  const s = plan.spec;
  const t = totals(plan);
  const resumable = resume && (resume.phase !== "cover" || resume.step > 0) && resume.phase !== "done";
  const official = `https://www.ikea.com/search/?q=${encodeURIComponent(s.name)}`;
  const tools = plan.tools.filter((x) => !x.optional && !x.included).map((x) => web(`tool.${x.id}`));
  return (
    <div className="pane cover">
      <div className="pane-scroll">
        <header className="pane-head">
          <p className="eyebrow">{s.brand ? `${s.brand}, ${s.category.toLowerCase()}` : s.category}</p>
          <h1 className="product-name">{s.name}</h1>
          <p className="product-variant">{s.variant}</p>
          {built && (
            <p className="built-pill">
              <ICheck size={15} strokeWidth={2.6} />
              {(() => {
                const m = buildMinutes(built.ms, built.full, s.minutes);
                const date = new Date(built.at).toLocaleDateString(web("lang.code") === "vi" ? "vi-VN" : "en-GB", { day: "numeric", month: "short" });
                return web(m ? "cover.builtIn" : "cover.built", { date, time: m ? fmtMin(m) : "" });
              })()}
            </p>
          )}
        </header>

        {s.variants && s.variants.length > 1 && (
          <div className="chips sizes" role="list" aria-label={web("cover.otherSizes")}>
            {chipLabels(s.variants.map((v) => v.label)).map((label, i) => {
              const v = s.variants![i];
              return (
                <Link key={v.slug} href={`/build/${v.slug}`} className={"chip" + (v.slug === s.slug ? " on" : "")} role="listitem" replace>
                  {label}
                </Link>
              );
            })}
          </div>
        )}

        <dl className="stats">
          <div>
            <dt>
              <IClock size={16} /> {web("cover.time")}
            </dt>
            <dd>{fmtMin(s.minutes)}</dd>
          </div>
          <div>
            <dt>
              {s.people === 2 ? <IPeople size={16} /> : <IPerson size={16} />} {web("cover.people")}
            </dt>
            <dd>{web(s.people === 2 ? "cover.two" : "cover.one")}</dd>
          </div>
          <div>
            <dt>
              <Dots value={s.difficulty} /> {web("cover.level")}
            </dt>
            <dd>{["", web("cover.easy"), web("cover.medium"), web("cover.patient")][s.difficulty]}</dd>
          </div>
        </dl>

        <h3 className="section-title">{web("cover.beforeStart")}</h3>
        <ul className="prep">
          <li>
            <span className="prep-ico">
              <IRuler size={18} />
            </span>
            <span>
              <Rich text={web("cover.clearFloor", { space: floorSpace(plan) })} />
            </span>
          </li>
          <li>
            <span className="prep-ico">
              <IBox size={18} />
            </span>
            <span>
              <Rich text={web("cover.partsInSteps", { panels: t.panels, fittings: t.fittings, steps: plan.steps.length })} />
            </span>
          </li>
          {tools.length > 0 && (
            <li>
              <span className="prep-ico">
                <IWrench size={18} />
              </span>
              <span>
                <Rich text={web("cover.youWant", { tools: tools.join(web("lang.andA")).toLowerCase() })} />
              </span>
            </li>
          )}
          {t.twoAt.length > 0 && s.people === 1 && (
            <li>
              <span className="prep-ico">
                <IPeople size={18} />
              </span>
              <span>{web("cover.askHelp", { steps: t.twoAt.slice(0, 2).join(web("lang.and")) })}</span>
            </li>
          )}
          {s.watchOut?.slice(0, 2).map((w) => (
            <li key={w}>
              <span className="prep-ico">
                <ISparkle size={18} />
              </span>
              <span>{w}</span>
            </li>
          ))}
        </ul>

        {s.siblings && s.siblings.length > 0 && (
          <>
            <h3 className="section-title">{web("cover.otherProducts", { name: s.name })}</h3>
            <div className="chips">
              {s.siblings.slice(0, 6).map((v) => (
                <Link key={v.slug} href={`/build/${v.slug}`} className="chip ghost">
                  {v.label}
                </Link>
              ))}
            </div>
          </>
        )}

        {via === "scan" ? (
          <div className="callout note">
            <ISparkle size={18} />
            <div>
              <b>{web(s.custom?.fromCover ? "cover.scanCoverTitle" : "cover.scanTitle")}</b>
              <span>
                {s.custom?.fromCover
                  ? web("cover.scanCoverBody") + (SCAN_ENABLED ? web("cover.scanCoverBodyScan") : web("cover.scanCoverBodyNoScan"))
                  : web("cover.scanBody")}
              </span>
              {s.custom?.fromCover && SCAN_ENABLED && (
                <Link href="/scan" className="callout-link">
                  {web("cover.scanPages")}
                </Link>
              )}
            </div>
          </div>
        ) : (
          via !== "catalog" && (
            <div className="callout note">
              <ISparkle size={18} />
              <div>
                <b>{web(via === "ai" ? "cover.aiTitle" : "cover.guessTitle")}</b>
                <span>{web(via === "ai" ? "cover.aiBody" : "cover.guessBody")}</span>
                {via === "guess" && onOwnSteps && (
                  <button className="callout-link plain" onClick={onOwnSteps.act}>
                    {onOwnSteps.text}
                  </button>
                )}
              </div>
            </div>
          )
        )}
        <div className="cover-links">
          {via !== "scan" && (
            <a className="official" href={official} target="_blank" rel="noreferrer">
              {web("cover.findManual")} <IExternal size={15} />
            </a>
          )}
          <Link className="official" href={`/build/${s.slug}/print`}>
            <IPrint size={15} /> {web("cover.print")}
          </Link>
        </div>
        <p className="cover-note">{web("cover.note")}</p>
      </div>
      <div className="pane-foot">
        {resumable ? (
          <>
            <button className="btn primary big" onClick={onResume}>
              <span>{resume.phase === "steps" ? web("cover.continueAt", { n: resume.step + 1 }) : web("cover.continue")}</span>
              <IArrowRight />
            </button>
            <div className="foot-row center">
              <button className="btn link" onClick={onStart}>
                {web("cover.startAgain")}
              </button>
            </div>
          </>
        ) : built ? (
          <>
            <button className="btn primary big" onClick={onStart} autoFocus>
              <span>{web("cover.buildAnother")}</span>
              <IArrowRight />
            </button>
            <div className="foot-row center">
              <button className="btn link" onClick={onReview}>
                {web("cover.lookThrough")}
              </button>
            </div>
          </>
        ) : (
          <button className="btn primary big" onClick={onStart} autoFocus>
            <span>{web("cover.start")}</span>
            <IArrowRight />
          </button>
        )}
      </div>
    </div>
  );
}

function shortVariant(l: string) {
  return l
    .replace(/^[^,]+,\s*/, "")
    .replace(/^chest of /i, "")
    .replace(/^drawer unit, /i, "")
    .replace(/^shoe cabinet with /i, "");
}

/** Chip text per variant: the size, plus whatever sets a variant apart from a twin of the same size (sit/stand, 6 drawers, with storage). */
function chipLabels(labels: string[]) {
  const short = labels.map(shortVariant);
  return labels.map((l, i) => {
    const twins = labels.filter((_, j) => short[j] === short[i]).map((t) => t.split(",")[0].split(" "));
    if (twins.length < 2) return tidy(short[i]);
    const words = l.split(",")[0].split(" ");
    let k = 0;
    while (k < words.length && twins.every((t) => t[k] === words[k])) k++;
    const extra = words
      .slice(k)
      .join(" ")
      .replace(/\//g, " and ");
    return tidy(extra && extra !== short[i] ? `${extra}, ${short[i]}` : short[i]);
  });
}


/** IKEA's shorthand spelled out, first letter up. */
function tidy(t: string) {
  const s = spellOut(t)
    // a size never breaks across lines
    .replace(/ × /g, "\u00a0×\u00a0")
    .replace(/(\d) cm\b/g, "$1\u00a0cm");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function fmtMin(m: number) {
  if (m < 60) return tr("common.min", { n: m });
  const h = Math.floor(m / 60), r = m % 60;
  return r ? tr("common.hoursMin", { h, m: r }) : tr("common.hours", { n: h });
}
