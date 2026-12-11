import { NavLink, useLocation } from "react-router-dom";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Wordmark from "../marks/Wordmark";
import { SITE_PAGES } from "../../data/site";

const NAV = [
  { to: "/", label: "Home" },
  ...SITE_PAGES,
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [desktopFits, setDesktopFits] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const accessLinkRef = useRef<HTMLAnchorElement>(null);
  const accessRuleRef = useRef<HTMLSpanElement>(null);
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const row = rowRef.current;
    const wordmark = wordmarkRef.current;
    const nav = navRef.current;
    const accessLink = accessLinkRef.current;
    const accessRule = accessRuleRef.current;
    if (!row || !wordmark || !nav || !accessLink || !accessRule) return;

    const desktopBreakpoint = window.matchMedia("(min-width: 1280px)");
    const measure = () => {
      const { columnGap, paddingLeft, paddingRight } = getComputedStyle(row);
      const available = row.getBoundingClientRect().width - parseFloat(paddingLeft) - parseFloat(paddingRight);
      // Reserve the underline's expanded width so hovering cannot switch menus.
      const hoveredRuleWidth = 1.5 * parseFloat(getComputedStyle(document.documentElement).fontSize);
      const accessWidth = accessLink.getBoundingClientRect().width - accessRule.getBoundingClientRect().width + hoveredRuleWidth;
      const needed = wordmark.getBoundingClientRect().width + nav.getBoundingClientRect().width + accessWidth + 2 * parseFloat(columnGap);
      const fits = desktopBreakpoint.matches && needed <= available;

      setDesktopFits(fits);
      if (fits) setOpen(false);
    };

    // Intrinsic widths change when the web font loads and when the nav gaps change.
    const observer = new ResizeObserver(measure);
    [row, wordmark, nav, accessLink].forEach((element) => observer.observe(element));
    desktopBreakpoint.addEventListener("change", measure);
    measure();
    return () => {
      observer.disconnect();
      desktopBreakpoint.removeEventListener("change", measure);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-editorial ${
        scrolled
          ? "bg-ink/85 backdrop-blur-md border-b hairline"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div ref={rowRef} className="container-editorial relative flex items-center justify-between gap-6 py-4 md:py-5">
        <div ref={wordmarkRef} className="flex shrink-0">
          <Wordmark size="sm" />
        </div>

        <div inert={!desktopFits} className={desktopFits ? "contents" : "invisible absolute right-full top-0 flex w-max"}>
          <nav ref={navRef} className="flex shrink-0 items-center gap-5 2xl:gap-8 whitespace-nowrap text-center text-[11px] uppercase tracking-[0.14em] text-mist">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `relative transition-colors duration-300 hover:text-cream ${
                    isActive ? "text-cream" : ""
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute -bottom-2 left-0 right-0 h-px bg-cream origin-left transition-transform duration-500 ease-editorial ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <a
            ref={accessLinkRef}
            href="mailto:info@pomaikai.co?subject=Partnership%20Request"
            className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[11px] uppercase tracking-[0.22em] text-cream border hairline-strong hover:border-cream hover:bg-cream hover:text-ink px-5 py-2.5 transition-all duration-300"
          >
            Request Access
            <span ref={accessRuleRef} className="w-4 h-px bg-cream group-hover:w-6 group-hover:bg-ink transition-all duration-300" />
          </a>
        </div>

        <button
          aria-label="Menu"
          className="text-cream"
          hidden={desktopFits}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((s) => !s)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        hidden={desktopFits}
        inert={!open}
        className={`overflow-hidden transition-all duration-500 ease-editorial bg-ink border-t hairline ${
          open ? "max-h-[calc(100dvh-4.5rem)] overflow-y-auto opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="container-editorial py-10 flex flex-col gap-6">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `font-serif text-3xl tracking-tight transition-colors ${
                  isActive ? "text-cream" : "text-cream/70"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <a
            href="mailto:info@pomaikai.co?subject=Partnership%20Request"
            className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-ink bg-cream px-5 py-3 w-fit"
          >
            Request Access
          </a>
        </nav>
      </div>
    </header>
  );
}
