"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ExpandableTextProps {
  text: string;
  limit?: number;
  className?: string;
  buttonClassName?: string;
}

export function ExpandableText({ text, limit = 120, className, buttonClassName }: ExpandableTextProps) {
  const [expanded, setExpanded] = useState(false);
  
  if (!text) return null;
  
  const shouldTruncate = text.length > limit;
  const displayText = expanded || !shouldTruncate ? text : `${text.slice(0, limit).trim()}...`;

  return (
    <div className="flex flex-col items-start">
      <p className={cn("font-inter text-sm leading-relaxed", className)}>
        {displayText}
      </p>
      {shouldTruncate && (
        <button
          onClick={(e) => {
            e.preventDefault();
            setExpanded(!expanded);
          }}
          className={cn(
            "text-[10px] uppercase tracking-widest mt-2 hover:opacity-70 transition-opacity font-semibold",
            buttonClassName
          )}
        >
          {expanded ? "See Less" : "See More"}
        </button>
      )}
    </div>
  );
}
