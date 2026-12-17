import type { TargetAndTransition, Transition } from "motion/react";

export type MotionPreset =
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "scale"
  | "fade";

export interface EntranceMotionProps {
  /** Tipo de animación de entrada (por defecto: "fade-up") */
  preset?: MotionPreset;
  /** Retraso en segundos (ideal para escalonar elementos) */
  delay?: number;
  /** Duración en segundos (por defecto: 0.7) */
  duration?: number;
  /** Distancia de desplazamiento en px para presets direccionales (por defecto: 32) */
  distance?: number;
  /** Si es true, anima inmediatamente al montar en lugar de esperar al scroll */
  immediate?: boolean;
  /** Si es true, solo anima la primera vez que entra en pantalla (por defecto: true) */
  once?: boolean;
  /** Porcentaje visible requerido para disparar whileInView (por defecto: 0.18) */
  amount?: number | "some" | "all";
}

export const SMOOTH_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export function getPresetStates(
  preset: MotionPreset,
  distance: number
): { initial: TargetAndTransition; visible: TargetAndTransition } {
  switch (preset) {
    case "fade-up":
      return {
        initial: { opacity: 0, y: distance },
        visible: { opacity: 1, y: 0 },
      };
    case "fade-down":
      return {
        initial: { opacity: 0, y: -distance },
        visible: { opacity: 1, y: 0 },
      };
    case "fade-left":
      return {
        initial: { opacity: 0, x: distance },
        visible: { opacity: 1, x: 0 },
      };
    case "fade-right":
      return {
        initial: { opacity: 0, x: -distance },
        visible: { opacity: 1, x: 0 },
      };
    case "scale":
      return {
        initial: { opacity: 0, scale: 0.9, y: 14 },
        visible: { opacity: 1, scale: 1, y: 0 },
      };
    case "fade":
    default:
      return {
        initial: { opacity: 0 },
        visible: { opacity: 1 },
      };
  }
}

export function buildTransition(
  duration: number,
  delay: number,
  custom?: Transition
): Transition {
  return {
    duration,
    delay,
    ease: SMOOTH_EASE,
    ...custom,
  };
}
