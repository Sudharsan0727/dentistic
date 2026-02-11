import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { CounterStats } from "@/components/CounterStats";
import { Journey } from "@/components/Journey";
import { Diagnosis } from "@/components/Diagnosis";
import { ParallaxCTA } from "@/components/ParallaxCTA";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";
import { ImageComparison } from "@/components/ImageComparison";
import { Team } from "@/components/Team";
import { Concierge } from "@/components/Concierge";
import { FAQ } from "@/components/FAQ";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <ParallaxCTA />
      <CounterStats />
      <Diagnosis />
      <Concierge />
      <ImageComparison />
      <Team />
      <Journey />

      <Testimonials />
      <FAQ />

      <Footer />
    </main>
  );
}
