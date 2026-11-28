import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import HeroStage from "@/components/home/HeroStage";
import { HeroSearch } from "@/components/home/HomeClient";
import Resume from "@/components/home/Resume";
import { Catalog } from "@/components/home/Sections";
import Compare from "@/components/home/Compare";
import { HeroLead, HeroTitle, HowItWorks, PopularHead, ScanLink, TgPill, TryLabel } from "@/components/home/HomeCopy";
import { SCAN_ENABLED } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const QUICK = [
  { slug: "kallax-2x2", label: "KALLAX" },
  { slug: "bissa-shoe-cabinet-2-compartments", label: "BISSA" },
  { slug: "malm-3-drawers", label: "MALM" },
  { slug: "poang-armchair", label: "POÄNG" },
  { slug: "billy-80x202", label: "BILLY" },
];

export default function Home() {
  return (
    <div className="site">
      <SiteHeader />

      <section className="hero">
        <div className="hero-copy">
          <TgPill />
          <HeroTitle />
          <HeroLead />
          <HeroSearch />
          <div className="quick">
            <TryLabel />
            {QUICK.map((q) => (
              <Link key={q.slug} href={`/build/${q.slug}`} className="chip">
                {q.label}
              </Link>
            ))}
          </div>
          <Resume />
          {SCAN_ENABLED && <ScanLink />}
        </div>
        <HeroStage />
      </section>

      <HowItWorks />

      <section className="popular" id="popular">
        <PopularHead />
        <Catalog limit={9} />
      </section>

      <Compare />

      <SiteFooter />
    </div>
  );
}
