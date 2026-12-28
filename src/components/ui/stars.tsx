import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarsProps {
  rating: number;
  className?: string;
  size?: number;
  showValue?: boolean;
  reviewCount?: number;
}

export function Stars({ rating, className, size = 13, showValue = false, reviewCount }: StarsProps) {
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span className="inline-flex items-center gap-0.5" role="img" aria-label={`Rated ${rating} out of 5`}>
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            width={size}
            height={size}
            aria-hidden="true"
            className={cn(
              index + 1 <= Math.round(rating) ? "fill-gold text-gold" : "fill-transparent text-forest/25",
            )}
            strokeWidth={1.6}
          />
        ))}
      </span>
      {showValue ? (
        <span className="text-xs font-semibold text-ink/70">
          {rating.toFixed(1)}
          {typeof reviewCount === "number" ? <span className="font-medium text-ink/45"> ({reviewCount})</span> : null}
        </span>
      ) : null}
    </span>
  );
}
