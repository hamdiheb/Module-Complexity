/**
 * Remove duplicate items from a sequence.
 *
 * Original Time Complexity: O(n²)
 * The original code uses a nested loop to compare every item with the
 * previously collected unique items.
 *
 * Space Complexity: O(n)
 * A new collection is created to store unique items.
 *
 * Optimal Time Complexity: O(n)
 * A Set allows constant-time lookups, so each item only needs to be checked once.
 *
 * @param {Array} inputSequence - Sequence containing possible duplicates
 * @returns {Array} Sequence containing only unique items
 */
export function removeDuplicates(inputSequence) {
  return [...new Set(inputSequence)]
}
