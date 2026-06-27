import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Features from "./components/sections/Features";
import Services from "./components/sections/Services";
import Works from "./components/sections/Works";
import TechStack from "./components/sections/TechStack";
import Experience from "./components/sections/Experience";
import CtaSection from "./components/sections/CtaSection";
import Footer from "./components/layout/Footer";
import SmoothScroll from "./components/layout/SmoothScroll";

export default function App() {
  return (
    <SmoothScroll>
      <main className="relative bg-black text-[#E1E0CC] min-h-screen selection:bg-primary/20 selection:text-primary">
        <Hero />
        <About />
        
        {/* Unified, seamless background container for all subsequent sections */}
        <div className="relative bg-black">
          <div className="bg-noise absolute inset-0 opacity-[0.15] pointer-events-none z-5" />
          <Features />
          <Services />
          <Works />
          <TechStack />
          <Experience />
          <CtaSection />
          <Footer />
        </div>
      </main>
    </SmoothScroll>
  );
}
