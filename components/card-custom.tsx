import React from "react"
import { cn } from "@/lib/utils"

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export const CustomCard = React.forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border border-border bg-card p-6 text-card-foreground shadow-sm hover:shadow-md transition-shadow",
      className,
    )}
    {...props}
  />
))

CustomCard.displayName = "CustomCard"
