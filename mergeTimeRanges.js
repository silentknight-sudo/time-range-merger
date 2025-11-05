/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);

  const merged = [];
  let [curStart, curEnd] = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    const [nextStart, nextEnd] = sorted[i];

    if (nextStart <= curEnd || nextStart - curEnd <= threshold) {
      curEnd = Math.max(curEnd, nextEnd);
    } else {
      merged.push([curStart, curEnd]);
      [curStart, curEnd] = sorted[i];
    }
  }

  merged.push([curStart, curEnd]);
  return merged;
};

module.exports = {
  mergeTimeRanges,
};
