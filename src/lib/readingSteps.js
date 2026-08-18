/**
 * Return the step that contains the reader's current vertical reading point.
 * Offsets must be ordered from top to bottom, as DOM elements are in a page.
 */
export function currentStepIndex(offsets, readingPoint) {
  if (!Array.isArray(offsets) || offsets.length === 0) return 0;

  let current = 0;
  for (let index = 0; index < offsets.length; index += 1) {
    if (offsets[index] > readingPoint) break;
    current = index;
  }
  return current;
}

/** Keep previous/next navigation inside the available step range. */
export function clampStepIndex(index, total) {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(total - 1, index));
}

/** Convert the active step into the percentage shown by the progress bar. */
export function stepProgress(index, total) {
  if (total <= 0) return 0;
  return ((clampStepIndex(index, total) + 1) / total) * 100;
}
