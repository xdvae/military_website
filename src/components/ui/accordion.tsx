"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Accordion as AccordionPrimitive } from "@animate-ui/react/primitives/radix-ui"
import { AnimateIcon } from "@animate-ui/react/icons"
import { Plus } from "@/components/animate-ui/icons/plus"

function Accordion({
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "rounded-[var(--r)] border border-[var(--line)] bg-card px-[26px] transition-[background,box-shadow] duration-300 data-[state=open]:bg-white data-[state=open]:shadow-[var(--shadow-sm)]",
        className
      )}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AnimateIcon animateOnHover asChild>
        <AccordionPrimitive.Trigger
          data-slot="accordion-trigger"
          className={cn(
            "group/acc flex flex-1 cursor-pointer items-center justify-between gap-5 border-0 bg-transparent py-6 text-left text-lg font-medium tracking-[-.02em] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
            className
          )}
          {...props}
        >
          {children}
          <span className="grid size-8 flex-none place-items-center rounded-full bg-[var(--bg)] transition-[transform,background,color] duration-[400ms] ease-[var(--ease)] group-data-[state=open]/acc:rotate-45 group-data-[state=open]/acc:bg-[var(--ink)] group-data-[state=open]/acc:text-white">
            <Plus size={14} strokeWidth={2.4} />
          </span>
        </AccordionPrimitive.Trigger>
      </AnimateIcon>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden"
      {...props}
    >
      <div className={cn("max-w-[70ch] pb-6 text-[var(--muted)]", className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
