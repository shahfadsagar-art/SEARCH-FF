import * as React from "react"
import { cn } from "@/src/lib/utils"

const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default' | 'outline' | 'ghost' }>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          "h-10 px-4 py-2",
          variant === 'default' && "bg-yellow-500 text-black hover:bg-yellow-400 font-bold",
          variant === 'outline' && "border border-zinc-800 bg-transparent hover:bg-zinc-800 text-zinc-100",
          variant === 'ghost' && "hover:bg-zinc-800 hover:text-zinc-100 text-zinc-400",
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
