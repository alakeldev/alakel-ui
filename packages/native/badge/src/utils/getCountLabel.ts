export function getCountLabel(count: number, max = 99, showZero = false) {
  if (!Number.isFinite(count)) return null;

  const normalizedCount = Math.max(0, Math.trunc(count));

  if (normalizedCount === 0 && !showZero) return null;

  const displayLimit = Number.isFinite(max) ? Math.max(1, Math.trunc(max)) : 99;

  return {
    label:
      normalizedCount > displayLimit
        ? `${displayLimit}+`
        : String(normalizedCount),
    accessibilityLabel: String(normalizedCount),
  };
}
