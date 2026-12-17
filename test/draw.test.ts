import { describe, expect, it } from "vitest";
import { derangement } from "@/lib/draw";

describe("derangement", () => {
  it.each(Array.from({ length: 28 }, (_, i) => i + 3))("is valid for %i people", (n) => {
    for (let run = 0; run < 50; run++) {
      const p = derangement(n);
      expect(p).toHaveLength(n);
      // nobody gets themselves
      p.forEach((receiver, giver) => expect(receiver).not.toBe(giver));
      // everyone gives once (one entry per index) and receives once (receivers are a permutation)
      expect([...p].sort((a, b) => a - b)).toEqual([...Array(n).keys()]);
    }
  });

  it("produces different draws", () => {
    const seen = new Set(Array.from({ length: 50 }, () => derangement(5).join()));
    expect(seen.size).toBeGreaterThan(1);
  });
});
