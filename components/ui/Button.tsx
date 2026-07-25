import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: "default" | "outline" | "ghost"
  href?: string
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", asChild = false, href, ...props }, ref) => {
    
    // We render an anchor tag if asChild is true and href is passed, otherwise a button
    if (asChild && href) {
      const anchorProps = props as React.AnchorHTMLAttributes<HTMLAnchorElement>;
      return (
        <a
          href={href}
          className={cn(
            "inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[0.78rem] tracking-[0.1em] uppercase font-semibold border transition-all duration-300 ease-[cubic-bezier(0.16,0.84,0.44,1)] cursor-pointer",
            {
              "bg-[var(--gold-500)] text-[var(--navy-950)] border-transparent hover:bg-[var(--gold-400)] hover:-translate-y-0.5": variant === "default",
              "border-[rgba(244,239,228,0.35)] text-[var(--paper)] hover:border-[var(--gold-400)] hover:text-[var(--gold-400)] bg-transparent": variant === "outline",
              "border-[var(--gold-500)] text-[var(--gold-400)] hover:bg-[var(--gold-500)] hover:text-[var(--navy-950)] bg-transparent py-2.5 px-5 text-[0.72rem]": variant === "ghost",
            },
            className
          )}
          {...anchorProps}
        >
          {props.children}
        </a>
      );
    }
    
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[0.78rem] tracking-[0.1em] uppercase font-semibold border transition-all duration-300 ease-[cubic-bezier(0.16,0.84,0.44,1)] cursor-pointer",
          {
            "bg-[var(--gold-500)] text-[var(--navy-950)] border-transparent hover:bg-[var(--gold-400)] hover:-translate-y-0.5": variant === "default",
            "border-[rgba(244,239,228,0.35)] text-[var(--paper)] hover:border-[var(--gold-400)] hover:text-[var(--gold-400)] bg-transparent": variant === "outline",
            "border-[var(--gold-500)] text-[var(--gold-400)] hover:bg-[var(--gold-500)] hover:text-[var(--navy-950)] bg-transparent py-2.5 px-5 text-[0.72rem]": variant === "ghost",
          },
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
