/**
 * Pure keyboard logic for Tabs, following the WAI-ARIA Authoring Practices
 * tabs pattern: ArrowLeft/ArrowRight move with wrap-around, Home goes to
 * the first tab, End goes to the last. Returns null for keys Tabs ignores.
 */
export function nextTabIndex(
  key: string,
  currentIndex: number,
  tabCount: number,
): number | null {
  if (tabCount <= 0) return null;
  switch (key) {
    case "ArrowRight":
      return (currentIndex + 1) % tabCount;
    case "ArrowLeft":
      return (currentIndex - 1 + tabCount) % tabCount;
    case "Home":
      return 0;
    case "End":
      return tabCount - 1;
    default:
      return null;
  }
}
