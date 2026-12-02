import { useEffect } from "react";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Services from "./components/sections/Services";
import Process from "./components/sections/Process";
import Contact from "./components/sections/Contact";
import { Routes, Route, useLocation } from "react-router-dom";
import CaseStudy from "./pages/caseStudy";
import caseStudies from "./data/caseStudies.json";
import getPageMetadata from "./utils/pageMetadata";

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    const metadata = getPageMetadata(pathname, caseStudies);
    document.title = metadata.title;

    const setMeta = (selector, attr, value) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', "content", metadata.description);
    setMeta('link[rel="canonical"]', "href", metadata.url);
    setMeta('meta[property="og:type"]', "content", metadata.type);
    setMeta('meta[property="og:title"]', "content", metadata.title);
    setMeta('meta[property="og:description"]', "content", metadata.description);
    setMeta('meta[property="og:image"]', "content", metadata.image);
    setMeta('meta[property="og:url"]', "content", metadata.url);
    setMeta('meta[name="twitter:card"]', "content", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "content", metadata.title);
    setMeta(
      'meta[name="twitter:description"]',
      "content",
      metadata.description,
    );
    setMeta('meta[name="twitter:image"]', "content", metadata.image);
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <main id="contenu">
              <Hero />
              <About />
              <Projects />
              <Services />
              <Process />
              <Contact />
            </main>
          }
        />
        <Route path="/projets/:projectId" element={<CaseStudy />} />
        <Route
          path="*"
          element={
            <main id="contenu" className="section-pad">
              <div className="container">
                <h1>Page introuvable</h1>
                <a href={import.meta.env.BASE_URL}>Retour à l’accueil</a>
              </div>
            </main>
          }
        />
      </Routes>
      <Footer />
    </>
  );
}
