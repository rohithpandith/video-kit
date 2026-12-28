import { Easing, interpolate, spring } from "remotion";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0 -> 1 springy pop starting at `start`. */
export const pop = (frame: number, fps: number, start = 0, damping = 12) =>
  spring({ frame: frame - start, fps, config: { damping, stiffness: 170, mass: 0.7 } });

export const ease = (frame: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(frame, [a, b], [from, to], { ...clamp, easing: Easing.bezier(0.33, 0, 0.2, 1) });

/** Deterministic wobble, handy for idle life. */
export const wobble = (frame: number, period: number, amp: number, phase = 0) =>
  Math.sin(((frame / period) * 2 + phase) * Math.PI) * amp;
