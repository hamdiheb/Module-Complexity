/**
 * Find if there is a pair of numbers that sum to a given target value.
 *
 * Original Time Complexity: O(n²)
 * The original code uses nested loops to compare every possible pair of numbers.
 *
 * Space Complexity: O(n)
 * A Set is used to store numbers that have already been seen.
 *
 * Optimal Time Complexity: O(n)
 * The array is traversed once, and Set lookups are O(1) on average.
 *
 * @param {Array<number>} numbers - Array of numbers to search through
 * @param {number} target - Target sum to find
 * @returns {boolean} True if pair exists, false otherwise
 */
export function hasPairWithSum(numbers, target) {
  const seen = new Set()

  for (const num of numbers) {
    if (seen.has(target - num)) {
      return true
    }

    seen.add(num)
  }

  return false
}
