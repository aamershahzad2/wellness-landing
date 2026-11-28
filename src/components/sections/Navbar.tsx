import { Link } from "react-router-dom";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GradientButton } from "@/components/ui/gradient-button";
import { Logo } from "@/components/Logo";

const links = ["Weight Loss", "Strength", "Anti-Aging", "Hair Growth", "Mood", "More"];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-gray-50">
      <nav className="container flex h-16 items-center justify-between gap-6" aria-label="Main">
        <Logo />
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l}>
              <a href={`/#${l.toLowerCase().replace(/\s+/g, "-")}`} className="text-sm font-medium transition-opacity hover:opacity-60">
                {l}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <Button asChild className="hidden md:inline-flex">
            <Link to="/product/compounded-semaglutide">Get started</Link>
          </Button>
          <GradientButton>
            <User />
            Login
          </GradientButton>
        </div>
      </nav>
    </header>
  );
}
