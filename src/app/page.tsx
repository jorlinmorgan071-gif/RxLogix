import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { Pipeline } from "@/components/sections/pipeline";
import { Outcomes } from "@/components/sections/outcomes";
import { TrustStrip } from "@/components/sections/trust-strip";
import { FooterCta } from "@/components/sections/footer-cta";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <Hero />
        <Pipeline />
        <Outcomes />
        <TrustStrip />
      </main>
      <FooterCta />
    </>
  );
}
