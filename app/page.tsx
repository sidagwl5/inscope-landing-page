import Header from "../sections/Header";
import Hero from "../sections/Hero";
import Logos from "../sections/Logos";
import Methodology from "../sections/Methodology";
import Playground from "../sections/Playground";
import Features from "../sections/Features";
import Testimonials from "../sections/Testimonials";
import FAQ from "../sections/FAQ";
import CTA from "../sections/CTA";
import Footer from "../sections/Footer";

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <div className="section-divider"></div>
          <Logos />
          <div className="section-divider divider-primary"></div>
          <Methodology />
          <div className="section-divider"></div>
          <Playground />
          <div className="section-divider"></div>
          <Features />
          <div className="section-divider divider-primary"></div>
          <Testimonials />
          <div className="section-divider"></div>
          <FAQ />
          <div className="section-divider"></div>
          <CTA />
        </main>
        <Footer />
      </div>
    </div>
  );
}
