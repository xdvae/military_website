"use client";

import { motion } from "motion/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { demoWeek } from "@/lib/data";

// Demo series for the other ranges (sample figures, like the rest of the dashboard).
const RANGES: Record<string, { unit: string; data: [string, number][] }> = {
  Week: { unit: "jobs", data: demoWeek },
  Month: { unit: "jobs", data: [["W1", 38], ["W2", 44], ["W3", 41], ["W4", 47]] },
  Year: { unit: "jobs", data: [["Jan", 160], ["Feb", 150], ["Mar", 172], ["Apr", 181], ["May", 176], ["Jun", 190], ["Jul", 168], ["Aug", 158], ["Sep", 185], ["Oct", 194], ["Nov", 188], ["Dec", 142]] },
};

function Bars({ data, unit }: { data: [string, number][]; unit: string }) {
  const max = Math.max(...data.map(([, v]) => v));
  const peak = data.findIndex(([, v]) => v === max);
  return (
    <div className="bars">
      {data.map(([d, v], i) => (
        <Tooltip key={d}>
          <TooltipTrigger asChild>
            <div tabIndex={0} aria-label={`${d}: ${v} ${unit}`}>
              <span className="mono" style={{ fontSize: 12 }}>{v}</span>
              <motion.i
                className={i === peak ? "hi" : undefined}
                initial={{ height: 0 }}
                animate={{ height: Math.round((v / max) * 150) }}
                transition={{ type: "spring", stiffness: 260, damping: 26, delay: i * 0.04 }}
                style={{ animation: "none" }}
              />
              <small>{d}</small>
            </div>
          </TooltipTrigger>
          <TooltipContent>{v} {unit}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}

export default function JobsChart() {
  return (
    <Tabs defaultValue="Week">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <h3>Jobs</h3>
        <TabsList style={{ width: 240 }}>
          {Object.keys(RANGES).map((r) => (
            <TabsTrigger key={r} value={r}>{r}</TabsTrigger>
          ))}
        </TabsList>
      </div>
      {Object.entries(RANGES).map(([r, { data, unit }]) => (
        <TabsContent key={r} value={r}>
          <Bars data={data} unit={unit} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
