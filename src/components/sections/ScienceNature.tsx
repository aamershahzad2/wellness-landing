import { Link } from "react-router-dom";
import { Atom, FlaskConical, Leaf, Rabbit, TreePine, Wheat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GradientButton } from "@/components/ui/gradient-button";

const badges = [
  { icon: Rabbit, label: ["Cruelty", "Free"] },
  { icon: TreePine, label: ["Sustainably", "Sourced"] },
  { icon: Leaf, label: ["Plant", "Based"] },
  { icon: FlaskConical, label: ["Lab", "Tested"] },
  { icon: Atom, label: ["Science", "Backed"] },
  { icon: Wheat, label: ["Gluten", "Free"] },
];

export function ScienceNature() {
  return (
    <section id="anti-aging" className="bg-gray-50 py-28">
      <div className="container">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
            Discover the harmony of science and nature.
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link to="/product/nad-plus">Get started</Link>
            </Button>
            <GradientButton size="lg">Learn more</GradientButton>
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {badges.map(({ icon: Icon, label }) => (
            <li
              key={label.join(" ")}
              className="flex flex-col items-center gap-5 rounded-2xl bg-white p-8 text-center shadow-[2px_4px_12px_rgba(0,0,0,0.08)]"
            >
              <Icon className="h-20 w-20" strokeWidth={1.5} aria-hidden="true" />
              <span className="text-lg font-medium leading-tight">
                {label[0]}
                <br />
                {label[1]}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
