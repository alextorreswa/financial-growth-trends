const { sortedSquaredGrowth } = require("../src/sortedSquaredGrowth.js");

describe("sortedSquaredGrowth - normal cases", () => {
  test("Example 1", () => {
    expect(sortedSquaredGrowth([-5, -2, 0, 3, 10])).toEqual([0, 4, 9, 25, 100]);
  });

  test("Example 2", () => {
    expect(sortedSquaredGrowth([-8, -3, 2, 4, 12])).toEqual([4, 9, 16, 64, 144]);
  });

  test("Mixed negatives and positives", () => {
    expect(sortedSquaredGrowth([-7, -1, 1, 2, 6])).toEqual([1, 1, 4, 36, 49]);
  });
});

describe("sortedSquaredGrowth - edge cases", () => {
  test("Empty array", () => {
    expect(sortedSquaredGrowth([])).toEqual([]);
  });

  test("Single element", () => {
    expect(sortedSquaredGrowth([-4])).toEqual([16]);
  });

  test("All negative values", () => {
    expect(sortedSquaredGrowth([-9, -6, -2])).toEqual([4, 36, 81]);
  });
});