"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ExpandableText } from "./expandable-text";
import { Shield } from "lucide-react";

export const HoverEffect = ({
  items,
  className,
}: {
  items: {
    title: string;
    description: string;
    link: string;
    code: string;
    diff: string;
  }[];
  className?: string;
}) => {
  let [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
        className
      )}
    >
      {items.map((item, idx) => {
        const isInteractive = item?.link && item.link !== "#";
        const Component = isInteractive ? "a" : "div";
        return (
          <Component
            href={isInteractive ? item.link : undefined}
            key={item?.title}
            className="relative group block h-full w-full"
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 h-full w-full bg-[#d4af37]/10 block border border-[#d4af37]/40 shadow-[0_0_30px_rgba(212,175,55,0.15)]"
                layoutId="hoverBackground"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: { duration: 0.15 },
                }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.15, delay: 0.2 },
                }}
              />
            )}
          </AnimatePresence>
          <Card>
            <div className="flex justify-between items-start mb-6 border-b border-[#d4af37]/20 pb-4">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#d4af37]" />
                <span className="text-[#fef3c7] font-podium text-xl tracking-widest uppercase">{item.code}</span>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-[#d4af37] border border-[#d4af37]/30 bg-[#020b18] px-2.5 py-1 font-semibold">
                {item.diff}
              </span>
            </div>
            <CardTitle>{item.title}</CardTitle>
            <CardDescription>{item.description}</CardDescription>
          </Card>
        </Component>
        );
      })}
    </div>
  );
};

export const Card = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "h-full w-full p-8 overflow-hidden bg-[#05142b] border border-[#d4af37]/30 group-hover:border-[#d4af37] relative z-20 transition-all duration-300 shadow-xl",
        className
      )}
    >
      <div className="relative z-50">
        <div>{children}</div>
      </div>
    </div>
  );
};

export const CardTitle = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <h3 className={cn("text-white font-podium text-2xl mb-3 uppercase transition-colors group-hover:text-[#fef3c7]", className)}>
      {children}
    </h3>
  );
};

export const CardDescription = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <ExpandableText 
      text={children as string} 
      className={cn("text-slate-300 text-sm leading-relaxed", className)} 
      buttonClassName="text-[#d4af37] hover:text-white" 
      limit={120}
    />
  );
};
