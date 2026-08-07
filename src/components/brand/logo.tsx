import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  priority?: boolean;
  /** Compact horizontal mark for nav */
  variant?: "full" | "nav";
};

export function Logo({ className, priority = false, variant = "nav" }: LogoProps) {
  const isNav = variant === "nav";

  return (
    <Image
      src="/wish2care-logo.png"
      alt="Wish2Care"
      width={isNav ? 148 : 220}
      height={isNav ? 72 : 110}
      priority={priority}
      className={cn(
        "w-auto object-contain object-left",
        isNav ? "h-14 sm:h-16" : "h-20",
        className
      )}
    />
  );
}
