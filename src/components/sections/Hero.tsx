import { Link } from "react-router-dom";
import { ArrowRight, DollarSign, Star, Syringe, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";

const features = [
  { icon: Syringe, text: "Same active ingredient as Ozempic® & Wegovy®" },
  { icon: DollarSign, text: "No hidden fees, no insurance required" },
  { icon: Truck, text: "Free 2-day shipping, discreetly packaged" },
];

const colA = products.slice(0, 4).map((p) => p.image);
const colB = products.slice(4, 8).map((p) => p.image);

function MarqueeColumn({ images, reverse = false }: { images: string[]; reverse?: boolean }) {
  const items = [...images, ...images];
  return (
    <div className="relative h-full overflow-hidden">
      <div className={`flex flex-col gap-4 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
        {items.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            aria-hidden={i >= images.length}
            className="aspect-square w-full rounded-2xl object-cover shadow-[2px_4px_12px_rgba(0,0,0,0.08)]"
          />
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="weight-loss" className="container grid items-center gap-12 py-12 lg:grid-cols-2 lg:py-16">
      <div className="space-y-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm shadow-[2px_4px_12px_rgba(0,0,0,0.08)]">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-600">
            <Star className="h-3.5 w-3.5 fill-white text-white" />
          </span>
          <span className="font-medium">4.5 Average Rating</span>
          <span className="text-muted-foreground">•</span>
          <span className="text-muted-foreground">453 Reviews</span>
        </div>

        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
          Compounded Semaglutide for Weight Loss
        </h1>

        <ul className="space-y-4">
          {features.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-[2px_4px_12px_rgba(0,0,0,0.08)]">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <span className="text-base md:text-lg">{text}</span>
            </li>
          ))}
        </ul>

        <div className="h-px w-full bg-border" />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-3xl font-bold">$296/mo</p>
            <p className="text-sm text-muted-foreground">*No matter the dose</p>
          </div>
          <Button asChild size="lg">
            <Link to="/product/compounded-semaglutide">Get Started</Link>
          </Button>
        </div>

        <Link
          to="/product/compounded-semaglutide"
          className="group flex items-center gap-4 rounded-3xl bg-white p-3 pr-5 shadow-[2px_4px_12px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-[2px_6px_18px_rgba(0,0,0,0.12)]"
        >
          <img src={products[0].image} alt="" className="h-16 w-16 rounded-2xl object-cover" />
          <div className="flex-1">
            <p className="font-semibold">Is This Right for You?</p>
            <p className="text-sm text-muted-foreground">Take our 2-minute eligibility quiz</p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 transition-transform group-hover:translate-x-1">
            <ArrowRight className="h-5 w-5" />
          </span>
        </Link>
      </div>

      <div className="relative hidden h-[640px] grid-cols-2 gap-4 lg:grid" aria-hidden="true">
        <MarqueeColumn images={colA} />
        <MarqueeColumn images={colB} reverse />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </div>
    </section>
  );
}
