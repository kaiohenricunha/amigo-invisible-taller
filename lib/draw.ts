import { randomInt } from "node:crypto";

// Returns p where person i gives to person p[i]: a uniformly random permutation with no fixed points.
// Rejection sampling: about e (~2.7) shuffles on average. Needs n >= 2.
export function derangement(n: number): number[] {
  for (;;) {
    const p = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      [p[i], p[j]] = [p[j], p[i]];
    }
    if (p.every((v, i) => v !== i)) return p;
  }
}
