import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GradientButton } from "@/components/ui/gradient-button";

const guides = [
  { category: "Weight Loss", image: "/images/guides/weight-loss.svg", text: "How GLP-1 medications work, and what to expect in your first 90 days." },
  { category: "Strength", image: "/images/guides/strength.svg", text: "Build and keep lean muscle with peptides, protein and smart training." },
  { category: "Anti-Aging", image: "/images/guides/anti-aging.svg", text: "The science of NAD+ and why cellular energy declines as we age." },
  { category: "Hair Growth", image: "/images/guides/hair-growth.svg", text: "Finasteride vs. minoxidil: choosing the right treatment for hair loss." },
];

export function HealthGuide() {
  return (
    <section id="hair-growth" className="bg-gray-50 py-28">
      <div className="container">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
            Your guide to health and wellness starts here.
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg">Explore guides</Button>
            <GradientButton size="lg">Talk to a clinician</GradientButton>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map((g) => (
            <article key={g.category} className="flex flex-col rounded-3xl bg-white p-3 pb-6 shadow-[2px_4px_12px_rgba(0,0,0,0.08)]">
              <img src={g.image} alt="" className="h-48 w-full rounded-3xl object-cover" />
              <p className="mb-6 mt-5 flex-1 px-3 text-base">{g.text}</p>
              <a
                href="#"
                className="mx-3 inline-flex items-center gap-1 self-start rounded-full border-2 border-zinc-900/[0.13] px-4 py-2 text-sm font-medium transition-colors hover:border-zinc-900/30"
              >
                {g.category}
                <ChevronRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
