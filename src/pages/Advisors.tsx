import PageTransition from "../components/layout/PageTransition";
import { ADVISORS_ORIGIN, BRANDS } from "../data/site";
import PageIntro from "../components/layout/PageIntro";
import SectorQuote from "../components/layout/SectorQuote";
import PillarList from "../components/layout/PillarList";
import CtaBand from "../components/layout/CtaBand";

export default function Advisors() {
  return (
    <PageTransition>
      <PageIntro
        eyebrow="Inner Circle."
        title={BRANDS.advisors.label}
        subtitle={BRANDS.advisors.description}
        image={{ src: BRANDS.advisors.image.path, alt: "Riverfront promenade with a boat passing historic buildings" }}
        cta={{ href: ADVISORS_ORIGIN, label: "Visit Akamai Advisors" }}
      />

      <SectorQuote sector="collective" />

      <PillarList
        eyebrow="Grow with us"
        heading={
          <>
            <span className="italic text-cream">Laulima.</span> Many hands
            working together.
          </>
        }
        pillars={[
          {
            index: "01",
            title: "Private Advisory",
            meta: "Board-level guidance",
            body: "Board-level guidance. Quarterly reviews. Ongoing counsel. Network access.",
          },
          {
            index: "02",
            title: "Strategic Partnerships",
            meta: "Aligned operators",
            body: "Aligned operators. Deals. Equity opportunities. Value beyond capital.",
          },
          {
            index: "03",
            title: "Creative Finance",
            meta: "Law of circulation",
            body: `Personalized "creative" financed deals. Based upon value delivered. Law of circulation.`,
          },
        ]}
      />

      {/* CLOSING NOTE — Waiwai. */}
      <section className="py-32 md:py-44 border-t hairline bg-obsidian">
        <div className="container-editorial">
          <div className="max-w-4xl">
            <p className="text-[10px] uppercase tracking-[0.35em] text-bone mb-8">
              A note on partnership
            </p>
            <p className="font-serif text-3xl md:text-5xl text-cream leading-[1.08] text-balance">
              <span className="italic text-cream">Waiwai.</span> True wealth.
              Health. Value. Resources. Assets. Abundance.
            </p>
            <p className="mt-10 font-serif italic text-mist text-lg md:text-xl max-w-[46ch]">
              The room stays small on purpose. Partners are chosen for
              alignment, not appetite.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Founding Partner"
        title="Ready to become a founding partner?"
        ctaLabel="Apply Now"
        href="mailto:info@pomaikai.co?subject=Founding%20Partner%20Application"
      />
    </PageTransition>
  );
}
