"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn } from "cn"

/**
 * shadcn Switch, extended with:
 * - size "lg" (roomy enough to hold icons)
 * - thumbIcon: rendered inside the sliding thumb
 * - checkedIcon / uncheckedIcon: shown in the track on the side the thumb is not covering
 */
function Switch({
  className,
  size = "default",
  thumbIcon,
  checkedIcon,
  uncheckedIcon,
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default" | "lg"
  thumbIcon?: React.ReactNode
  checkedIcon?: React.ReactNode
  uncheckedIcon?: React.ReactNode
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent transition-all outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px] data-[size=lg]:h-8 data-[size=lg]:w-[60px] data-[size=lg]:px-[3px] dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:bg-primary data-unchecked:bg-input dark:data-unchecked:bg-input/80 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      {(checkedIcon || uncheckedIcon) && (
        <span aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-between px-2 [&_svg]:size-3.5">
          <span className="opacity-0 transition-opacity duration-300 group-data-checked/switch:opacity-100">{checkedIcon}</span>
          <span className="opacity-100 transition-opacity duration-300 group-data-checked/switch:opacity-0">{uncheckedIcon}</span>
        </span>
      )}
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none relative z-10 grid place-items-center rounded-full bg-background shadow-sm ring-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 group-data-[size=lg]/switch:size-[26px] group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=lg]/switch:data-checked:translate-x-[28px] dark:data-checked:bg-primary-foreground group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0 group-data-[size=lg]/switch:data-unchecked:translate-x-0 dark:data-unchecked:bg-foreground [&_svg]:size-4"
      >
        {thumbIcon}
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  )
}

export { Switch }
