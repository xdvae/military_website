/**
 * Shared icon helpers. Every glyph comes from Animate UI (src/components/animate-ui/icons);
 * these only bundle the site's recurring patterns.
 */
import { AnimateIcon } from "@animate-ui/react/icons";
import { ArrowRight } from "@/components/animate-ui/icons/arrow-right";
import { Star } from "@/components/animate-ui/icons/star";

export { ArrowRight, Star, AnimateIcon };

/** The brand star, filled (Animate UI star with a fill). */
export function BrandStar({ size = 20, ...rest }: React.ComponentProps<typeof Star>) {
  return <Star size={size} fill="currentColor" stroke="none" {...rest} />;
}

/** "Open" arrow on tiles: Animate UI arrow-right turned to point up-right. */
export function ArrowUpRight() {
  return <ArrowRight size={16} style={{ rotate: "-45deg" }} />;
}

/** Five stars that pop in one after another when scrolled into view. */
export function Stars({ label }: { label?: string }) {
  return (
    <div className="stars" aria-label={label} aria-hidden={label ? undefined : true} role={label ? "img" : undefined}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={16} fill="currentColor" animateOnView animateOnViewOnce delay={i * 90} />
      ))}
    </div>
  );
}

export function ProgressiveBlur({ light, style }: { light?: boolean; style?: React.CSSProperties }) {
  return (
    <div className={`pblur${light ? " light" : ""}`} style={style} aria-hidden="true">
      <i /><i /><i /><i /><i /><i /><i />
    </div>
  );
}
