import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GradientButton } from "@/components/ui/gradient-button";
import { getProduct } from "@/data/products";

export default function Product() {
  const { handle = "" } = useParams();
  const product = getProduct(handle);

  if (!product) {
    return (
      <section className="container py-28 text-center">
        <h1 className="text-4xl font-semibold">Product not found</h1>
        <Button asChild className="mt-8">
          <Link to="/">Back to home</Link>
        </Button>
      </section>
    );
  }

  return (
    <section className="container grid items-center gap-12 py-12 lg:grid-cols-2 lg:py-20">
      <img src={product.image} alt={product.title} className="aspect-square w-full rounded-2xl object-cover shadow-lg" />
      <div className="space-y-6">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-60">
          <ArrowLeft className="h-4 w-4" /> All treatments
        </Link>
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">{product.category}</p>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{product.title}</h1>
        <p className="text-lg text-muted-foreground">{product.description}</p>
        <p className="text-3xl font-bold">
          ${product.price}
          <span className="text-base font-normal text-muted-foreground"> per month</span>
        </p>
        <div className="flex flex-wrap gap-3">
          <Button size="lg">Start online visit</Button>
          <GradientButton size="lg">See if you're eligible</GradientButton>
        </div>
      </div>
    </section>
  );
}
