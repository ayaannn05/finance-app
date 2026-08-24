import { describe, expect, it } from "vitest";

import {
  calculateBudgetUsage,
  calculateNetWorth,
  calculateSavingsRate,
} from "@/lib/finance/calculations";

describe("finance calculations", () => {
  it("calculates net worth", () => {
    expect(calculateNetWorth(100_000, 25_000)).toBe(75_000);
  });

  it("calculates savings rate", () => {
    expect(calculateSavingsRate(10_000, 6_000)).toBe(40);
  });

  it("clamps savings rate to 0 when expenses exceed income", () => {
    expect(calculateSavingsRate(10_000, 12_000)).toBe(0);
  });

  it("calculates budget usage", () => {
    expect(calculateBudgetUsage(3_200, 5_000)).toBe(64);
  });
});
