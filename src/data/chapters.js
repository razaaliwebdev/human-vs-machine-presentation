/** Chapter beats shown when entering these slide indices (0-based) forward. */
export const CHAPTERS = [
  {
    atIndex: 5,
    part: "PART 2",
    title: "The case for YES",
    subtitle: "AI is catching up",
    member: "Member 2",
  },
  {
    atIndex: 10,
    part: "PART 3",
    title: "The case for NO",
    subtitle: "What AI still lacks",
    member: "Member 3",
  },
  {
    atIndex: 15,
    part: "PART 4",
    title: "Reality check and verdict",
    subtitle: "Jobs, risks, Pakistan, together",
    member: "Member 4",
  },
];

/**
 * Verdict meter lean: -1 NO … 0 center … +1 YES
 * Hidden on slide 1 and 20 (indices 0 and 19).
 */
export function meterLeanForIndex(index) {
  if (index <= 0 || index >= 19) return null;
  if (index >= 5 && index <= 9) return 0.72;
  if (index >= 10 && index <= 14) return -0.72;
  return 0;
}
