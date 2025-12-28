import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg text-sm font-medium uppercase transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-white hover:bg-primary-dark",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90",
        destructiveOutline:
          "border border-destructive text-destructive hover:bg-destructive/10",
        outline:
          "border border-primary text-primary bg-white hover:bg-primary/10 hover:text-primary-dark",
        secondary:
          "bg-secondary text-white hover:bg-secondary/80",
        ghost: "text-secondary hover:bg-neutral-100",
        link: "text-primary underline-offset-4 hover:underline",
        neutral: "border border-secondary bg-white text-secondary hover:bg-neutral-100",
        soft: "bg-primary/10 text-primary hover:text-primary-dark hover:bg-primary/20",
      },
      size: {
        default: "h-12 sm:h-[50px] px-4 py-2",
        xs: "h-9 px-3",
        sm: "h-10 px-4 py-2",
        md: "h-12 px-4 py-2",
        lg: "h-14 px-4 py-2",
        icon: "h-10 w-10",
        zero: "p-0 h-auto",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
