import * as React from "react"
import { cn } from "@/utils/cn"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "success" | "warning"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const baseStyles = "inline-flex items-center rounded-sm border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"

  const variants = {
    default: "border-transparent bg-accent text-white",
    secondary: "border-transparent bg-zinc-800 text-zinc-100",
    destructive: "border-transparent bg-red-500/20 text-red-400",
    success: "border-transparent bg-success/20 text-success",
    warning: "border-transparent bg-warning/20 text-warning",
    outline: "text-zinc-100",
  }

  return (
    <div className={cn(baseStyles, variants[variant], className)} {...props} />
  )
}

export { Badge }
