# Merge Discontinuous Time Ranges

### ✅ Problem Statement
Given an array of time ranges (`[start, end)` timestamps in milliseconds), merge:
- overlapping ranges
- ranges separated by gaps smaller than or equal to a given threshold

### 🚀 Solution Approach
1. Sort the ranges by start time.
2. Iterate over them and:
   - If ranges overlap OR the gap between them is within threshold → merge.
   - Else push the previous range into a result array.

### 📦 Function Signature

```js
/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */
```
