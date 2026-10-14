export function nextStepIndex(current: number, count: number): number {
  return count > 0 ? (current + 1) % count : 0;
}