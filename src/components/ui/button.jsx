import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const Button = React.forwardRef(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-medium",
          "ring-offset-background transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          "disabled:pointer-events-none disabled:opacity-50",

          variant === "default" &&
            "bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-primary/40",
          variant === "outline" &&
            "border-2 border-primary text-primary hover:bg-primary/10",
          variant === "ghost" &&
            "hover:bg-accent hover:text-accent-foreground",
          variant === "glass" &&
            "backdrop-blur-sm bg-white/5 border border-white/10 hover:bg-white/10",

          size === "default" && "h-10 px-4 py-2",
          size === "sm" && "h-9 rounded-lg px-3",
          size === "lg" && "h-12 rounded-xl px-8 text-base",
          size === "icon" && "h-10 w-10",

          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };