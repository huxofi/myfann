import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import Process from "@/components/Process";
import CaseStudy from "@/components/CaseStudy";
import OurInfluencers from "@/components/OurInfluencers";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      {/* Unified gradient wrapper for Hero + TrustBar */}
      <div 
        className="relative"
        style={{
          backgroundColor: "#FFDAC1",
          backgroundImage: "radial-gradient(circle at 100% 0%, #FFFFB5 20%, transparent 60%)",
        }}
      >
        <Hero />
        <TrustBar />
        <OurInfluencers />
      </div>
      <Services />
      <Process />
      <CaseStudy />
      <div 
        className="relative"
        style={{
          backgroundColor: "#FFDAC1",
          backgroundImage: "radial-gradient(circle at 100% 0%, #FFFFB5 20%, transparent 60%)",
        }}
      >
        <About />
        <FAQ />
      </div>
      <CTA />
      <Footer />
    </main>
  );
}
