import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Render the inner element as its child (e.g. a router <Link>). */
  asChild?: boolean;
  /** Classes for the outer gradient wrapper (width, margins…). */
  wrapperClassName?: string;
  size?: "sm" | "default" | "lg";
}

const sizes = {
  sm: "h-9 px-4 text-sm",
  default: "h-10 px-5 text-sm",
  lg: "h-12 px-8 text-base",
};

/**
 * A pill button with a 2px animated rainbow-gradient border.
 * On hover the gradient slides (backgroundPosition 0% → 200% over 0.8s).
 */
const GradientButton = React.forwardRef<HTMLButtonElement, GradientButtonProps>(
  ({ className, wrapperClassName, asChild = false, size = "default", children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <span
        className={cn(
          "group/gradient inline-flex rounded-full p-[2px]",
          "bg-gradient-to-r from-[#84a9fa] via-[#fb6fec] via-[#fba69e] via-[#fdd4a3] via-[#fb6fec] to-[#84a9fa] bg-[length:200%]",
          "[background-position:0%_50%] hover:animate-gradient-shift focus-within:animate-gradient-shift",
          wrapperClassName
        )}
      >
        <Comp
          ref={ref}
          className={cn(
            "inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-background font-medium text-foreground transition-colors",
            "focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
            sizes[size],
            className
          )}
          {...props}
        >
          {children}
        </Comp>
      </span>
    );
  }
);
GradientButton.displayName = "GradientButton";

export { GradientButton };
