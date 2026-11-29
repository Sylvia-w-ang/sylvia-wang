import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_[data-directional-arrow]_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-border bg-surface/60 text-foreground hover:border-neon/60 hover:bg-neon/5 hover:text-neon",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        disclosure: "group h-auto w-full whitespace-normal rounded-none px-0 py-7 text-left hover:bg-transparent hover:text-neon aria-expanded:text-neon",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        topic: "topic-tag h-auto rounded-none whitespace-normal font-normal bg-transparent hover:border-neon/50 hover:bg-neon/5 hover:text-neon focus-visible:ring-neon aria-pressed:border-neon aria-pressed:bg-neon/10 aria-pressed:text-neon aria-pressed:hover:border-neon aria-pressed:hover:bg-neon/15 aria-pressed:hover:text-neon",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-none px-3 text-xs",
        lg: "h-12 rounded-none px-8",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size }), variant === "disclosure" && "h-auto w-full whitespace-normal rounded-none px-0 py-7", className)} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
