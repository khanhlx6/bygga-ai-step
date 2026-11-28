import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import PageTitle from "@/components/PageTitle";
import SiteFooter from "@/components/SiteFooter";
import BrowseHead from "@/components/home/BrowseHead";
import { Catalog } from "@/components/home/Sections";

export const metadata: Metadata = { title: "All guides | Bygga", alternates: { canonical: "/browse" } };

export default function Page() {
  return (
    <div className="site">
      <SiteHeader />
      <PageTitle k="doc.browse" />
      <main className="browse">
        <BrowseHead />
        <Catalog search />
      </main>
      <SiteFooter />
    </div>
  );
}
