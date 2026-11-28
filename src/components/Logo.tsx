import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("text-xl font-semibold tracking-tight", className)}>
      Logo
    </Link>
  );
}
