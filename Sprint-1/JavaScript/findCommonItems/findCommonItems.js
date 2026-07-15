/**
 * Finds common items between two arrays.
 *
 * Time Complexity: O(n × m)
 * The function loops through the first array and uses `includes()` to search
 * the second array for each element.
 *
 * Space Complexity: O(n)
 * A new array is created to store the matching items.
 *
 * Optimal Time Complexity: O(n × m)
 * The complexity cannot be reduced without using an additional lookup
 * data structure such as a Set or a hash map.
 *
 * @param {Array} firstArray - First array to compare
 * @param {Array} secondArray - Second array to compare
 * @returns {Array} Array containing unique common items
 */
export const findCommonItems = (firstArray, secondArray) => [
  ...new Set(firstArray.filter((item) => secondArray.includes(item))),
]
