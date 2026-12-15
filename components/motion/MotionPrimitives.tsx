"use client";

import type { ComponentPropsWithoutRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  buildTransition,
  getPresetStates,
  type EntranceMotionProps,
} from "./motion-presets";

type SupportedTag =
  | "div"
  | "section"
  | "article"
  | "header"
  | "footer"
  | "h1"
  | "h2"
  | "h3"
  | "p"
  | "span"
  | "ul"
  | "li";

type MotionPrimitiveProps<T extends SupportedTag> = EntranceMotionProps &
  ComponentPropsWithoutRef<(typeof motion)[T]>;

function createMotionPrimitive<T extends SupportedTag>(tag: T) {
  const MotionTag = motion[tag] as React.ComponentType<
    ComponentPropsWithoutRef<(typeof motion)[T]>
  >;

  function MotionPrimitive({
    preset = "fade-up",
    delay = 0,
    duration = 0.45,
    distance = 18,
    immediate = false,
    once = true,
    amount = 0.12,
    initial,
    animate,
    whileInView,
    viewport,
    transition,
    ...rest
  }: MotionPrimitiveProps<T>) {
    const prefersReducedMotion = useReducedMotion();

    if (prefersReducedMotion) {
      return (
        <MotionTag
          {...(rest as ComponentPropsWithoutRef<(typeof motion)[T]>)}
        />
      );
    }

    const states = getPresetStates(preset, distance);
    const resolvedTransition = buildTransition(duration, delay, transition);

    return (
      <MotionTag
        initial={initial ?? states.initial}
        animate={immediate ? (animate ?? states.visible) : animate}
        whileInView={immediate ? whileInView : (whileInView ?? states.visible)}
        viewport={immediate ? viewport : (viewport ?? { once, amount })}
        transition={resolvedTransition}
        {...(rest as ComponentPropsWithoutRef<(typeof motion)[T]>)}
      />
    );
  }

  MotionPrimitive.displayName = `Motion.${tag.toUpperCase()}`;
  return MotionPrimitive;
}

export const Div = createMotionPrimitive("div");
export const Section = createMotionPrimitive("section");
export const Article = createMotionPrimitive("article");
export const Header = createMotionPrimitive("header");
export const Footer = createMotionPrimitive("footer");
export const H1 = createMotionPrimitive("h1");
export const H2 = createMotionPrimitive("h2");
export const H3 = createMotionPrimitive("h3");
export const P = createMotionPrimitive("p");
export const Span = createMotionPrimitive("span");
export const Ul = createMotionPrimitive("ul");
export const Li = createMotionPrimitive("li");
