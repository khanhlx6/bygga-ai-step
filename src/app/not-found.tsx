import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import PageTitle from "@/components/PageTitle";
import SiteFooter from "@/components/SiteFooter";
import { Figure } from "@/components/art/Figure";
import { HeroSearch } from "@/components/home/HomeClient";
import { LostCopy, LostAll } from "@/components/home/LostCopy";

export const metadata: Metadata = { title: "Page not found | Bygga", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="site">
      <SiteHeader />
      <PageTitle k="doc.lost" />
      <main className="lost">
        <Figure pose="think" bubble="?" size={120} />
        <LostCopy />
        <div className="lost-search">
          <HeroSearch />
        </div>
        <LostAll />
      </main>
      <SiteFooter />
    </div>
  );
}
