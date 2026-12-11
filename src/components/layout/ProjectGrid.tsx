import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PillBadge from "./PillBadge";

type Project = {
  name: string;
  niche: string;
  href: string;
  /** Badge label — "JDLO AI" or "Pomaika'i Ecosystem" */
  badge?: string;
  /** Optional screenshot URL — falls back to gradient tile if omitted. */
  image?: string;
  /**
   * When true, tile routes internally via React Router <Link> instead of
   * opening the href in a new tab. Used for /marketing/systems/:slug detail
   * pages so we own the click before handing off to the live product.
   */
  internal?: boolean;
};

/**
 * Portfolio case study grid — adapted from JP's jdlo.site portfolio pattern.
 * Each tile: visual on top, client + niche below, badge in corner, external link.
 *
 * PLACEHOLDER NOTE: We attempt each site's `/og-image.png` as the thumbnail.
 * When it 404s the browser shows nothing — the gradient wash + serif name still reads.
 * Real screenshots should replace these before Malachi ships this to clients.
 */
// Pomaika'i-delivered work, plus one JDLO site — Malachi OK'd JP slotting his
// own site 2026-07-20 (Aesthetics by Kayy pulled: client went her own way).
// Ask JP before adding anything new.
// Badge label "JDLO AI" → PillBadge renders as a link to jdlo.site so credit
// is clickable, but the main tile still routes to the client's live site.
const DEFAULT_PROJECTS: Project[] = [
  { name: "Waimea Lamb Co.", niche: "Agriculture · Storefront", href: "https://waimea-lamb-co.vercel.app", badge: "JDLO AI", image: "/portfolio/waimea-lamb.png" },
  { name: "The Sticker Smith", niche: "Print · E-Commerce", href: "https://tssprint.com", badge: "JDLO AI", image: "/portfolio/tssprint.png" },
  {
    name: "Pearls Farm Labor",
    niche: "Agriculture · Farm Labor",
    href: "https://www.pearlsfarminc.com",
    badge: "JDLO AI",
    image: "/portfolio/pearls-farm-labor.png",
  },
  {
    name: "Prosperando Vineyards",
    niche: "Wine · E-Commerce",
    href: "https://prosperandovineyards.com",
    badge: "JDLO AI",
    image: "/portfolio/prosperando-vineyards.png",
  },
];

/** Strip protocol and trailing slash so tiles display "waimea-lamb-co.vercel.app". */
function formatDomain(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

/**
 * When `bare` is true, renders only the tile grid — no section wrapper,
 * eyebrow, heading, or footer text. The marketing page uses this so it can supply
 * its own editorial framing above the grid.
 */
export default function ProjectGrid({
  projects = DEFAULT_PROJECTS,
  bare = false,
  separateMobileCaption = projects === DEFAULT_PROJECTS,
}: {
  projects?: Project[];
  bare?: boolean;
  separateMobileCaption?: boolean;
}) {
  const isDefaultPortfolio = projects === DEFAULT_PROJECTS;
  const desktopColumns = isDefaultPortfolio ? "lg:grid-cols-2" : "lg:grid-cols-3";
  const grid = (
    <div className={`grid grid-cols-1 ${desktopColumns} gap-0 border-t border-l hairline`}>
      {projects.map((project, index) => (
        <ProjectTile
          key={project.name}
          project={project}
          index={index}
          separateMobileCaption={separateMobileCaption}
          showFullScreenshot={isDefaultPortfolio && Boolean(project.image)}
        />
      ))}
    </div>
  );

  if (bare) return grid;

  return (
    <section className="py-32 md:py-44 border-t hairline">
      <div className="container-editorial">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-14 mb-16 md:mb-24 items-end">
          <div className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.35em] text-bone mb-6">Selected work</p>
          </div>
          <div className="md:col-span-8">
            <h2 className="font-serif text-display-md text-cream max-w-[20ch] text-balance leading-[1.02]">
              Real founders. Real sites. <span className="italic text-cream">Shipped.</span>
            </h2>
          </div>
        </div>

        {grid}

        <p className="mt-14 font-serif italic text-mist text-base md:text-lg max-w-[52ch]">
          More case studies as clients close. Pomaika&rsquo;i-built sites only —
          JDLO independent work lives elsewhere.
        </p>

        <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-mist">
          Case study PDFs on request · info@pomaikai.co
        </p>
      </div>
    </section>
  );
}

function ProjectTile({
  project,
  index,
  separateMobileCaption,
  showFullScreenshot,
}: {
  project: Project;
  index: number;
  separateMobileCaption: boolean;
  showFullScreenshot: boolean;
}) {
  const projectNumber = String(index + 1).padStart(2, "0");
  const linkLabel = project.internal ? "Case study →" : formatDomain(project.href);
  const seedGradient = [
    "linear-gradient(135deg, #26221c 0%, #3a3229 45%, #1e1a15 100%)",
    "linear-gradient(160deg, #1e1c17 0%, #33291f 50%, #1e1c17 100%)",
    "linear-gradient(120deg, #1a1a1a 0%, #2e2820 50%, #1a1a1a 100%)",
  ][index % 3];

  const motionProps = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: {
      duration: 0.7,
      delay: (index % 3) * 0.05,
      ease: [0.19, 1, 0.22, 1] as [number, number, number, number],
    },
    className:
      "group relative block border-r border-b hairline overflow-hidden hover:bg-obsidian/40 transition-colors duration-500",
  } as const;

  const inner = (
    <>
      {/* Visual — shorter on mobile (16:10) so 9 stacked tiles don't scroll forever */}
      <div
        className={`relative aspect-[16/10] sm:aspect-[4/3] overflow-hidden ${
          showFullScreenshot ? "lg:aspect-[16/10]" : ""
        }`}
        style={{ background: seedGradient }}
      >
        {/* Real screenshot when project.image is set — falls back to /og-image.png discovery,
            then to the number+name+niche fallback below. */}
        <img
          src={project.image || `${project.href.replace(/\/$/, "")}/og-image.png`}
          alt={`${project.name} — case study preview`}
          loading="lazy"
          className={`peer absolute inset-0 w-full h-full opacity-0 transition-transform duration-[900ms] ease-editorial ${
            separateMobileCaption
              ? "object-contain sm:object-cover sm:group-hover:scale-[1.02]"
              : "object-cover group-hover:scale-[1.02]"
          } ${showFullScreenshot ? "lg:object-contain lg:group-hover:scale-100" : ""}`}
          onLoad={({ currentTarget }) => {
            currentTarget.style.opacity = "1";
            currentTarget.dataset.loaded = "true";
          }}
          onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")}
        />
        {/* Portfolio fallback copy and systems tile overlay. */}
        <div className={`absolute inset-0 flex flex-col justify-between p-6 sm:p-7 pointer-events-none ${
          separateMobileCaption ? "max-sm:peer-data-[loaded=true]:hidden" : ""
        } ${showFullScreenshot ? "lg:peer-data-[loaded=true]:hidden" : ""}`}>
          <div className="flex items-start justify-between">
            <span className="font-serif italic text-cream/70 text-5xl sm:text-6xl leading-none tracking-tighter">
              {projectNumber}
            </span>
          </div>
          <div>
            <p className="font-serif text-cream text-2xl sm:text-3xl leading-tight">
              {project.name}
            </p>
            <p className="mt-2 text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-cream/60">
              {project.niche}
            </p>
            <p className="mt-3 text-[9px] uppercase tracking-[0.28em] text-cream/40 truncate">
              {linkLabel}
            </p>
          </div>
        </div>
        {showFullScreenshot && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 hidden bg-ink/70 px-2 py-1 text-[10px] tracking-[0.28em] text-cream lg:peer-data-[loaded=true]:block"
          >
            {projectNumber}
          </span>
        )}
        {/* Grain */}
        <div className="absolute inset-0 grain pointer-events-none" />
        {/* Hover arrow */}
        <div className={`absolute bottom-4 right-4 z-10 w-10 h-10 border hairline-strong items-center justify-center bg-ink/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
          separateMobileCaption ? "hidden sm:flex" : "flex"
        }`}>
          <ArrowUpRight size={16} className="text-cream" />
        </div>
      </div>
      {/* Meta strip */}
      <div className="flex items-baseline justify-between gap-4 px-6 py-6 border-t hairline">
        <div className={separateMobileCaption ? "max-sm:min-w-0" : undefined}>
          <p className="font-serif text-xl md:text-2xl text-cream leading-tight tracking-tight">
            {project.name}
          </p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.28em] text-mist">
            {project.niche}
          </p>
          {separateMobileCaption && (
            <p className="mt-3 break-words text-[9px] uppercase tracking-[0.28em] text-mist sm:hidden">
              {linkLabel}
            </p>
          )}
        </div>
        <div className={separateMobileCaption ? "flex shrink-0 flex-col items-end gap-3 self-start sm:contents" : "contents"}>
          {project.badge && (
            <div className={separateMobileCaption ? "sm:absolute sm:top-4 sm:right-4 sm:z-10" : "absolute top-4 right-4 z-10"}>
              <PillBadge href={project.badge === "JDLO AI" ? "https://jdlo.site" : undefined}>
                {project.badge}
              </PillBadge>
            </div>
          )}
          <span className="text-[10px] uppercase tracking-[0.28em] text-mist group-hover:text-cream transition-colors duration-500 whitespace-nowrap">
            {projectNumber} →
          </span>
        </div>
      </div>
    </>
  );

  // Internal tile → React Router Link. External tile → new-tab anchor.
  if (project.internal) {
    return (
      <motion.div {...motionProps}>
        <Link to={project.href} className="block">
          {inner}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.a
      href={project.href}
      target="_blank"
      rel="noreferrer noopener"
      {...motionProps}
    >
      {inner}
    </motion.a>
  );
}
