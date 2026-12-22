import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { Pipeline } from "@/components/sections/pipeline";
import { Outcomes } from "@/components/sections/outcomes";
import { TrustStrip } from "@/components/sections/trust-strip";
import { FooterCta } from "@/components/sections/footer-cta";

export default function Home() {
  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-precision-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian-950"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="top" tabIndex={-1} className="relative outline-none">
        <Hero />
        <Pipeline />
        <Outcomes />
        <TrustStrip />
      </main>
      <FooterCta />
    </>
  );
}
