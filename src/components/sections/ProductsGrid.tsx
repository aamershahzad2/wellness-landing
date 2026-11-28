import { Link } from "react-router-dom";
import { GradientButton } from "@/components/ui/gradient-button";
import { products } from "@/data/products";

export function ProductsGrid() {
  return (
    <section className="container py-20 md:py-28">
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-muted-foreground">Our Meds</p>
        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
          Medication Made Affordable Without The Insurance
        </h2>
      </div>
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {products.slice(0, 6).map((p) => (
          <article key={p.handle} className="flex flex-col">
            <Link to={`/product/${p.handle}`} className="block">
              <img
                src={p.image}
                alt={p.title}
                className="aspect-square w-full rounded-2xl object-cover shadow-lg transition-shadow duration-300 hover:shadow-xl"
              />
            </Link>
            <h3 className="mt-6 text-2xl font-semibold">{p.title}</h3>
            <p className="mt-1 mb-5 text-lg">
              ${p.price} <span className="text-muted-foreground">per month</span>
            </p>
            <GradientButton asChild wrapperClassName="mt-auto w-full" size="lg">
              <Link to={`/product/${p.handle}`}>Get Started</Link>
            </GradientButton>
          </article>
        ))}
      </div>
    </section>
  );
}
