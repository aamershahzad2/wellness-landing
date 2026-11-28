import { Link } from "react-router-dom";
import { Calendar, CheckCircle, Pill } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GradientButton } from "@/components/ui/gradient-button";
import { products } from "@/data/products";

const features = [
  { icon: Calendar, text: "Personalized plan from a licensed clinician in 24 hours" },
  { icon: Pill, text: "Medication delivered to your door every month" },
  { icon: CheckCircle, text: "Ongoing support and dose adjustments at no extra cost" },
];

export function WeightLoss() {
  return (
    <section className="bg-gray-50 py-20 md:py-28">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        <div className="space-y-8">
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
            Lose weight with a plan made just for you.
          </h2>
          <ul className="space-y-5">
            {features.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-4">
                <Icon className="mt-0.5 h-6 w-6 shrink-0" strokeWidth={1.75} />
                <span className="text-lg">{text}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/product/compounded-semaglutide">Get started</Link>
            </Button>
            <GradientButton size="lg">See if you're eligible</GradientButton>
          </div>
          <p className="max-w-md text-xs text-muted-foreground">
            *Prescription required. Results vary. Eligibility is determined by a licensed medical provider after an
            online consultation.
          </p>
        </div>
        <img
          src={products[1].image}
          alt="Compounded Tirzepatide vial"
          className="aspect-square w-full rounded-2xl object-cover shadow-[2px_4px_12px_rgba(0,0,0,0.08)]"
        />
      </div>
    </section>
  );
}
