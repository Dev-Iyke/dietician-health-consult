import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Packages } from "@/components/Packages";
import { CalendlyDiscoveryCall } from "@/components/CalendlyDiscoveryCall";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="top" className="min-h-screen bg-cream">
        <Hero />
        <Services />
        <About />
        <Packages />
        <CalendlyDiscoveryCall />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
