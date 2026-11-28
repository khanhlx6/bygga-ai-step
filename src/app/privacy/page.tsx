import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import PageTitle from "@/components/PageTitle";
import SiteFooter from "@/components/SiteFooter";
import PrivacyBody from "@/components/PrivacyBody";

export const metadata: Metadata = {
  title: "Privacy and terms | Bygga",
  description: "What Bygga keeps, what it sends where, and the terms for using the guides.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <div className="site">
      <SiteHeader />
      <PageTitle k="doc.privacy" />
      <PrivacyBody />
      <SiteFooter />
    </div>
  );
}
