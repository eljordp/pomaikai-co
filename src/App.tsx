import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import Marketing from "./pages/Marketing";
import SystemDetail from "./pages/SystemDetail";
import Funding from "./pages/Funding";
import Coaching from "./pages/Coaching";
import University from "./pages/University";
import Advisors from "./pages/Advisors";
import Partnerships from "./pages/Partnerships";
import NotFound from "./pages/NotFound";
import CrashCourse from "./pages/CrashCourse";
import { BRANDS, holdingMetadata, PARTNERSHIPS } from "./data/site";

function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });

    const { title, canonical, meta } = holdingMetadata(pathname, import.meta.env.POMAIKAI_SHARE_ORIGIN);
    document.title = title;
    const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
      ?? document.createElement("link");
    canonicalLink.rel = "canonical";
    canonicalLink.href = canonical;
    if (!canonicalLink.isConnected) document.head.append(canonicalLink);

    for (const [key, value] of Object.entries(meta)) {
      const attribute = key.startsWith("og:") ? "property" : "name";
      const tag = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
        ?? document.createElement("meta");
      tag.setAttribute(attribute, key);
      tag.content = value;
      if (!tag.isConnected) document.head.append(tag);
    }
  }, [pathname]);
  return null;
}

function App() {
  const location = useLocation();
  // The crash course is its own page, with its own header and no site footer.
  if (location.pathname.replace(/\/+$/, "") === "/crash-course") return <CrashCourse />;
  return (
    <div className="min-h-screen flex flex-col bg-ink text-cream">
      <RouteEffects />
      <Header />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path={BRANDS.marketing.to} element={<Marketing />} />
            <Route path={`${BRANDS.marketing.to}/systems/:slug`} element={<SystemDetail />} />
            <Route path={BRANDS.coaching.to} element={<Coaching />} />
            <Route path={BRANDS.funding.to} element={<Funding />} />
            <Route path={BRANDS.university.to} element={<University />} />
            <Route path={BRANDS.advisors.to} element={<Advisors />} />
            <Route path={PARTNERSHIPS.to} element={<Partnerships />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default App;
