/**
 * Defaults measured from a narrated vertical Short (see reference/HSxJah-b38E_study.json).
 * Use them as starting points, not rules: hold longer on a bill or chart the viewer must read.
 */
export const pacing = {
  shotSeconds: 2.0,
  whipSeconds: 0.3,
  whipShare: 0.27,
  wordsPerMinute: 166,
  captionWords: [1, 3] as const,
  captionY: 0.78,
  readSecondsPerBillRow: 0.6,
};

export const sec = (s: number, fps = 30) => Math.round(s * fps);
