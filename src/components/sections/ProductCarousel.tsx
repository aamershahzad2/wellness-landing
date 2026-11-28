import type * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GradientButton } from "@/components/ui/gradient-button";
import { products, type Product } from "@/data/products";
import { cn } from "@/lib/utils";

const cardHeight = "h-[32rem] sm:h-[40rem] md:h-[48rem]";

function ProductCard({ product, className, ...rest }: { product: Product; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("group relative overflow-hidden rounded-3xl", cardHeight, className)} {...rest}>
      <img
        src={product.image}
        alt={product.title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/0 to-black/45" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-6 pb-10 text-white md:p-8 md:pb-12">
        <p className="text-sm font-medium uppercase tracking-wider text-white/80">Starting at</p>
        <p className="text-3xl font-semibold">${product.price}/mo</p>
        <h3 className="mb-4 text-2xl font-semibold md:text-3xl">{product.title}</h3>
        <GradientButton asChild size="lg" wrapperClassName="self-start">
          <Link to={`/product/${product.handle}`}>Get Started</Link>
        </GradientButton>
      </div>
    </div>
  );
}

export function ProductCarousel() {
  const [featured, ...rest] = products;
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const cardWidth = () => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + 16 : 0;
  };

  const scrollTo = useCallback((i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(rest.length - 1, i));
    track.scrollTo({ left: clamped * cardWidth(), behavior: "smooth" });
  }, [rest.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const w = cardWidth();
      if (w) setIndex(Math.round(track.scrollLeft / w));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="strength" className="bg-gray-100 py-20 md:py-28">
      <div className="container grid gap-4 lg:grid-cols-2">
        <ProductCard product={featured} />

        <div className="relative min-w-0">
          <div
            ref={trackRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth"
            aria-roledescription="carousel"
            aria-label="More products"
          >
            {rest.map((p, i) => (
              <ProductCard
                key={p.handle}
                product={p}
                className="w-full shrink-0 snap-start"
                aria-label={`${i + 1} of ${rest.length}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollTo(index - 1)}
            disabled={index === 0}
            aria-label="Previous product"
            className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-100/80 backdrop-blur transition hover:bg-neutral-100 disabled:opacity-40"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollTo(index + 1)}
            disabled={index === rest.length - 1}
            aria-label="Next product"
            className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-100/80 backdrop-blur transition hover:bg-neutral-100 disabled:opacity-40"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
            {rest.map((p, i) => (
              <button
                key={p.handle}
                type="button"
                onClick={() => scrollTo(i)}
                aria-label={`Go to ${p.title}`}
                aria-current={i === index}
                className={cn(
                  "h-2 rounded-full transition-all",
                  i === index ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
