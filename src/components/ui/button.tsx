import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-purple text-white shadow-[0_6px_16px_rgba(98,42,127,0.28)] hover:bg-brand-purple-dark hover:-translate-y-0.5 active:translate-y-0 focus-visible:ring-brand-purple",
        secondary:
          "border-[1.5px] border-brand-purple bg-transparent text-brand-purple hover:bg-brand-purple-tint active:bg-brand-purple-tint/80 focus-visible:ring-brand-purple",
        soft: "bg-white/90 text-brand-ink border border-brand-line shadow-sm hover:bg-white hover:shadow-md focus-visible:ring-brand-purple",
        ghost:
          "bg-transparent text-brand-green hover:text-brand-green-dark hover:underline underline-offset-4 focus-visible:ring-brand-green",
        onDark:
          "bg-white text-brand-green shadow-[0_6px_18px_rgba(0,0,0,0.15)] hover:bg-brand-green-tint focus-visible:ring-white",
      },
      size: {
        default: "h-12 px-6",
        sm: "h-10 px-4 text-[13px]",
        lg: "h-13 px-7 text-[15px]",
        path: "h-auto min-h-[104px] flex-col items-start justify-start gap-0 rounded-2xl px-4 py-4 text-left",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
