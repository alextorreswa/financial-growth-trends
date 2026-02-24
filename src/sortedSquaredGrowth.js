function sortedSquaredGrowth(growthPercentages) {
  const n = growthPercentages.length;
  const result = new Array(n);

  let left = 0;
  let right = n - 1;
  let pos = n - 1;

  while (left <= right) {
    const leftSq = growthPercentages[left] ** 2;
    const rightSq = growthPercentages[right] ** 2;

    if (leftSq > rightSq) {
      result[pos] = leftSq;
      left++;
    } else {
      result[pos] = rightSq;
      right--;
    }
    pos--;
  }

  return result;
}

module.exports = { sortedSquaredGrowth };