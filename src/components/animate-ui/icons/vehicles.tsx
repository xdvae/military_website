'use client';

/**
 * Icons the Animate UI set doesn't ship (vehicles, social marks), built on the
 * same engine: IconWrapper + getVariants + useAnimateIconContext, so they take
 * animate / animateOnHover / animateOnView and inherit from <AnimateIcon> like
 * any registry icon.
 */

import * as React from 'react';
import { motion, type Variants } from 'motion/react';

import {
  getVariants,
  useAnimateIconContext,
  IconWrapper,
  type IconProps,
} from '@animate-ui/react/icons';

const drive = {
  default: {
    body: {
      initial: { y: 0, x: 0 },
      animate: {
        y: [0, -1.2, 0, -0.8, 0],
        x: [0, 1.5, 0],
        transition: { duration: 0.6, ease: 'easeInOut' },
      },
    },
    wheel: {
      initial: { rotate: 0 },
      animate: { rotate: 360, transition: { duration: 0.6, ease: 'easeInOut' } },
    },
  } satisfies Record<string, Variants>,
} as const;

type VehicleProps = IconProps<keyof typeof drive>;

function makeVehicle(body: React.ReactNode, wheels: [number, number][], name: string) {
  function IconComponent({ size, ...props }: VehicleProps) {
    const { controls } = useAnimateIconContext();
    const variants = getVariants(drive);
    return (
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        <motion.g variants={variants.body} initial="initial" animate={controls}>
          {body}
        </motion.g>
        {wheels.map(([cx, cy]) => (
          <motion.g
            key={cx}
            variants={variants.wheel}
            initial="initial"
            animate={controls}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          >
            <circle cx={cx} cy={cy} r={2} />
            <path d={`M${cx} ${cy - 2}v1`} />
          </motion.g>
        ))}
      </motion.svg>
    );
  }
  function Icon(props: VehicleProps) {
    return <IconWrapper icon={IconComponent} {...props} />;
  }
  Icon.displayName = name;
  return Icon;
}

export const Car = makeVehicle(<path d="M3 15h18v-3l-2-5H5l-2 5z" />, [[7, 16], [17, 16]], 'Car');
export const Truck = makeVehicle(<path d="M2 16h20v-4h-6V7H4l-2 5z" />, [[6, 17], [18, 17]], 'Truck');
export const Suv = makeVehicle(
  <>
    <path d="M3 16h18v-5l-3-5H6L3 11z" />
    <path d="M3 11h18" />
  </>,
  [[7, 17], [17, 17]],
  'Suv',
);
export const Minivan = makeVehicle(<path d="M2 16h20V9l-4-3H6L2 10z" />, [[7, 17], [17, 17]], 'Minivan');
export const TowTruck = makeVehicle(<path d="M3 17h2m4 0h6m4 0h2v-5l-3-5H8l-3 5H3z" />, [[7, 17], [17, 17]], 'TowTruck');

/* ---------- social marks ---------- */

const pop = {
  default: {
    group: {
      initial: { scale: 1, rotate: 0 },
      animate: {
        scale: [1, 0.85, 1.12, 1],
        rotate: [0, -8, 6, 0],
        transition: { duration: 0.55, ease: 'easeInOut' },
      },
    },
  } satisfies Record<string, Variants>,
} as const;

type MarkProps = IconProps<keyof typeof pop>;

function makeMark(children: React.ReactNode, name: string) {
  function IconComponent({ size, ...props }: MarkProps) {
    const { controls } = useAnimateIconContext();
    const variants = getVariants(pop);
    return (
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        <motion.g variants={variants.group} initial="initial" animate={controls} style={{ transformOrigin: 'center' }}>
          {children}
        </motion.g>
      </motion.svg>
    );
  }
  function Icon(props: MarkProps) {
    return <IconWrapper icon={IconComponent} {...props} />;
  }
  Icon.displayName = name;
  return Icon;
}

export const Facebook = makeMark(
  <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H6.5v3.5H9V21h3.5v-8.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />,
  'Facebook',
);
export const Instagram = makeMark(
  <>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
  </>,
  'Instagram',
);
