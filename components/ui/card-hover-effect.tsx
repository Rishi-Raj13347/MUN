"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";

import { useState } from "react";
import { ExpandableText } from "./expandable-text";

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
                className="absolute inset-0 h-full w-full bg-black/5 dark:bg-white/10 block"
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
            <div className="flex justify-between items-start mb-6">
              <span className="text-black/60 dark:text-white/60 font-podium text-xl tracking-widest uppercase">{item.code}</span>
              <span className="text-[10px] uppercase tracking-widest text-black/60 dark:text-white/60 border border-black/10 dark:border-white/10 px-2 py-1">{item.diff}</span>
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
        "h-full w-full p-8 overflow-hidden bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 group-hover:border-black/40 dark:group-hover:border-white/40 relative z-20 transition-colors",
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
    <h3 className={cn("text-black dark:text-white font-podium text-3xl mb-3 uppercase transition-colors group-hover:text-black/80 dark:group-hover:text-white/80", className)}>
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
      className={cn("text-black/60 dark:text-white/60", className)} 
      buttonClassName="text-black/80 dark:text-white/80" 
      limit={100}
    />
  );
};
