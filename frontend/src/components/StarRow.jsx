import React from "react";
import { Star } from "lucide-react";

export const StarRow = ({ value = 5, size = 16, className = "" }) => {
  return (
    <div className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < Math.round(value) ? "fill-[#FFB347] text-[#FFB347]" : "text-[#E5DAC9]"}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
};
