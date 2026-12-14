"use client";

/**
 * Site controls built from Animate UI components, so server pages can drop them in
 * with plain props: segmented choice, vehicle picker, select, switch, FAQ, numbers.
 */

import { useState } from "react";
import { AnimateIcon } from "@animate-ui/react/icons";
import { CountingNumber } from "@animate-ui/react/primitives/texts/counting-number";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Car, Minivan, Suv, Truck } from "@/components/animate-ui/icons/vehicles";

/** Single choice that can't be cleared (a click on the current one keeps it). */
function useChoice(initial: string) {
  const [value, setValue] = useState(initial);
  return { value, onValueChange: (v: string) => v && setValue(v) };
}

export function Seg({ options, label, className }: { options: string[]; label: string; className?: string }) {
  const choice = useChoice(options[0]);
  return (
    <ToggleGroup type="single" className={`seg${className ? ` ${className}` : ""}`} aria-label={label} {...choice}>
      {options.map((o) => (
        <ToggleGroupItem key={o} value={o}>{o}</ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

const VEHICLES = [
  { name: "Car", Icon: Car },
  { name: "Truck", Icon: Truck },
  { name: "SUV", Icon: Suv },
  { name: "Minivan", Icon: Minivan },
];

export function VehiclePick() {
  const choice = useChoice("Car");
  return (
    <ToggleGroup type="single" className="pick" aria-label="Vehicle type" {...choice}>
      {VEHICLES.map(({ name, Icon }) => (
        <AnimateIcon key={name} animateOnHover asChild>
          <ToggleGroupItem value={name}>
            <Icon size={26} strokeWidth={1.6} />
            <b>{name}</b>
          </ToggleGroupItem>
        </AnimateIcon>
      ))}
    </ToggleGroup>
  );
}

export function FormSelect({ id, options }: { id: string; options: string[] }) {
  return (
    <Select defaultValue={options[0]} name={id}>
      <SelectTrigger id={id}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o} value={o}>{o}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function LabelledSwitch({ id, label }: { id: string; label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <Switch id={id} />
      <label htmlFor={id} className="muted" style={{ fontSize: 14, fontWeight: 400 }}>{label}</label>
    </div>
  );
}

export function Faq({ items, className }: { items: [string, string][]; className?: string }) {
  return (
    <Accordion type="single" collapsible defaultValue="0" className={`faq${className ? ` ${className}` : ""}`}>
      {items.map(([q, a], i) => (
        <AccordionItem key={q} value={String(i)}>
          <AccordionTrigger>{q}</AccordionTrigger>
          <AccordionContent>{a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

/** Counts up when scrolled into view. */
export function Count({ to, from = 0, prefix = "", suffix = "", className, style }: { to: number; from?: number; prefix?: string; suffix?: string; className?: string; style?: React.CSSProperties }) {
  return (
    <span className={className} style={{ display: "block", ...style }}>
      {prefix}
      <CountingNumber number={to} fromNumber={from} thousandSeparator="" inView inViewOnce />
      {suffix}
    </span>
  );
}
