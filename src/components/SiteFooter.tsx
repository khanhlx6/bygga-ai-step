import Logo from "./Logo";
import SiteFooterCopy from "./SiteFooterCopy";
import { Crew } from "./art/Figure";

const CREW = [{ name: "Hassan", handle: "nutlope" }, { name: "Youssef", handle: "YoussefUIUX" }];

/** The footer's frame; every word in it comes from SiteFooterCopy, in the page's language. */
export default function SiteFooter() {
  return (
    <footer className="site-foot">
      <SiteFooterCopy logo={<Logo size={30} />} crew={<Crew names="Hassan & Youssef" size={128} className="foot-crew" />} crewLinks={CREW} />
    </footer>
  );
}
