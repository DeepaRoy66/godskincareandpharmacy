import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
  href?: string;
}

export function Logo({ variant = "dark", className, href = "/" }: LogoProps) {
  const light = variant === "light";

  return (
    <Link
      href={href}
      aria-label="GOD Skincare & Pharmacy — home"
      className={cn("group inline-flex shrink-0 items-center gap-3", className)}
    >
      <Image
        src="/images/logo.png"
        alt=""
        width={225}
        height={225}
        priority
        className={cn(
          "h-14 w-auto rounded-[1.1rem] bg-white p-1.5 transition-transform duration-500 group-hover:-rotate-6",
          light && "bg-cream",
        )}
      />
    </Link>
  );
}
