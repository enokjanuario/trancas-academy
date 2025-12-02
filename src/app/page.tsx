import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  Hero,
  Pain,
  Benefits,
  Modules,
  About,
  Testimonials,
  Bonus,
  Guarantee,
  Pricing,
  FAQ,
  FinalCTA,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Pain />
        <Benefits />
        <Modules />
        <About />
        <Testimonials />
        <Bonus />
        <Guarantee />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
