/**
 * Calculate the sum and product of integers in a list
 *
 * Note: the "sum" is every number added together
 * and the "product" is every number multiplied together
 * so for example: [2, 3, 5] would return
 * {
 *   "sum": 10,
 *   "product": 30
 * }
 *
 * Time Complexity: O(n)
 * The function loops through the array once, processing each element exactly once.
 *
 * Space Complexity: O(1)
 * Only two variables (sum and product) are used, regardless of the input size.
 *
 * Optimal Time Complexity: O(n)
 * This is the optimal time complexity because every element must be read at least
 * once to calculate both the sum and the product.
 *
 * @param {Array<number>} numbers - Numbers to process
 * @returns {Object} Object containing running total and product
 */
export function calculateSumAndProduct(numbers) {
  let sum = 0
  let product = 1

  // Refactored to use a single loop instead of two.
  // This reduces the number of iterations but keeps the time complexity at O(n).
  for (const num of numbers) {
    sum += num
    product *= num
  }

  return {
    sum,
    product,
  }
}
