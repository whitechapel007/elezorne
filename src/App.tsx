import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { AboutPage, ContactPage, DemoPage, NotFound, ServicesPage } from "./pages/ContentPages";
import { SolutionsPage } from "./pages/Solutions";
import { TrainingPage } from "./pages/Training";
import { ServiceDetailPage } from "./pages/ServiceDetail";

function ScrollAnimations() {
  const { pathname } = useLocation();

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section"));
    if (!sections.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("scroll-section", "is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    sections.forEach((section) => {
      section.classList.add("scroll-section");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <div className="site-shell flex flex-col min-h-screen">
        <ScrollAnimations />
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/erp-solutions" element={<ServiceDetailPage service="erp-solutions" />} />
            <Route path="/cloud-hosting" element={<ServiceDetailPage service="cloud-hosting" />} />
            <Route path="/software-development" element={<ServiceDetailPage service="software-development" />} />
            <Route path="/general-merchandise" element={<ServiceDetailPage service="general-merchandise" />} />
            <Route path="/training" element={<TrainingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/demo" element={<DemoPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
