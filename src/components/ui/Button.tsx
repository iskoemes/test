import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/utils/cn"
import { motion, HTMLMotionProps } from "framer-motion"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    
    // Convert button to a motion component if not asChild for smooth interactions
    const MotionComp = asChild ? Comp : motion.button

    const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
    
    const variants = {
      default: "bg-accent text-white shadow hover:bg-accent/90",
      destructive: "bg-red-500 text-white shadow-sm hover:bg-red-500/90",
      outline: "border border-zinc-700 bg-transparent shadow-sm hover:bg-zinc-800 hover:text-white",
      secondary: "bg-zinc-800 text-zinc-100 shadow-sm hover:bg-zinc-800/80",
      ghost: "hover:bg-zinc-800 hover:text-zinc-100 text-zinc-400",
      link: "text-accent underline-offset-4 hover:underline",
    }

    const sizes = {
      default: "h-9 px-4 py-2",
      sm: "h-8 rounded-md px-3 text-xs",
      lg: "h-10 rounded-md px-8",
      icon: "h-9 w-9",
    }

    const componentProps = asChild ? {
      className: cn(baseStyles, variants[variant], sizes[size], className),
      ref,
      ...props
    } : {
      className: cn(baseStyles, variants[variant], sizes[size], className),
      ref,
      whileHover: { scale: 1.02 },
      whileTap: { scale: 0.98 },
      ...props
    }

    return (
      // @ts-ignore
      <MotionComp
        {...componentProps}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
