import Hero from "./components/Hero.jsx";
import Stats from "./components/Stats.jsx";
import Clients from "./components/Clients.jsx";
import Edge from "./components/Edge.jsx";
import Domain from "./components/Domain.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import CAT from "./components/CAT.jsx";
import FAQ from "./components/FAQ.jsx";
import Testimonials from "./components/Testimonials.jsx";
import CTA from "./components/CTA.jsx";
import Footer from "./components/Footer.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Clients />
      <Edge />
      <CAT />
      <HowItWorks />
      
      <Domain />
      
      <FAQ />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}
