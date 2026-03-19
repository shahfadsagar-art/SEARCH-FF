import * as React from "react"
import { cn } from "@/src/lib/utils"

function Badge({ className, variant = "default", ...props }: React.HTMLAttributes<HTMLDivElement> & { variant?: "default" | "secondary" | "outline" | "destructive" }) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        variant === "default" && "border-transparent bg-yellow-500 text-black hover:bg-yellow-400",
        variant === "secondary" && "border-transparent bg-zinc-800 text-zinc-100 hover:bg-zinc-700",
        variant === "destructive" && "border-transparent bg-red-500 text-zinc-50 hover:bg-red-500/80",
        variant === "outline" && "text-zinc-100 border-zinc-700",
        className
      )}
      {...props}
    />
  )
}

export { Badge }
