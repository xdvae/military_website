"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { ToggleGroup as ToggleGroupPrimitive } from "@animate-ui/react/primitives/radix-ui"

/**
 * Animate UI toggle group. The highlight surface copies the computed background
 * of the item in [data-state=on] and springs between items, so the look lives
 * in globals.css (.seg, .pick, .slots, .cal) and only the "on" background matters.
 */
function ToggleGroup({
  className,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root>) {
  return <ToggleGroupPrimitive.Root data-slot="toggle-group" className={cn(className)} {...props} />
}

function ToggleGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  return <ToggleGroupPrimitive.Item data-slot="toggle-group-item" className={cn(className)} {...props} />
}

export { ToggleGroup, ToggleGroupItem }
