export interface ComponentIndexItem {
  id: string;
  name: string;
  category: string;
  status: string;
  description: string;
  tags: string[];
  palette: string[];
}

export const COMPONENT_CATEGORIES = [
  "All",
  "Actions",
  "Forms",
  "Feedback",
  "Layout",
  "Navigation",
  "Overlay",
] as const;

export const COMPONENT_INDEX: ComponentIndexItem[] = [
  {
    id: "button",
    name: "Button",
    category: "Actions",
    status: "Stable",
    description: "Primary, secondary, ghost, and danger actions in three sizes.",
    tags: ["action", "loading", "disabled", "submit"],
    palette: ["--ads-color-primary", "--ads-color-text", "--ads-color-border", "--ads-color-danger"],
  },
  {
    id: "textfield",
    name: "TextField",
    category: "Forms",
    status: "Stable",
    description: "Labelled input with hint, required marker, and error wiring.",
    tags: ["input", "email", "label", "error", "validation"],
    palette: ["--ads-color-surface-raised", "--ads-color-border-strong", "--ads-color-primary", "--ads-color-danger"],
  },
  {
    id: "switch",
    name: "Switch",
    category: "Forms",
    status: "Stable",
    description: "Immediate on and off setting with label and description.",
    tags: ["toggle", "setting", "checked", "preference"],
    palette: ["--ads-color-primary", "--ads-color-surface-sunken", "--ads-color-text", "--ads-color-border"],
  },
  {
    id: "alert",
    name: "Alert",
    category: "Feedback",
    status: "Stable",
    description: "Inline info, success, warning, and danger messages.",
    tags: ["message", "live region", "status", "error"],
    palette: ["--ads-color-info-dot", "--ads-color-success-dot", "--ads-color-warning-dot", "--ads-color-danger-dot"],
  },
  {
    id: "badge",
    name: "Badge",
    category: "Feedback",
    status: "Stable",
    description: "Compact status pill where text carries the meaning.",
    tags: ["status", "pill", "label", "tone"],
    palette: ["--ads-color-surface", "--ads-color-success-dot", "--ads-color-warning-dot", "--ads-color-info-dot"],
  },
  {
    id: "card",
    name: "Card",
    category: "Layout",
    status: "Stable",
    description: "Titled surface with body content and optional footer.",
    tags: ["surface", "container", "footer", "heading"],
    palette: ["--ads-color-surface-raised", "--ads-color-border", "--ads-color-text-muted", "--ads-color-primary"],
  },
  {
    id: "tabs",
    name: "Tabs",
    category: "Navigation",
    status: "Stable",
    description: "WAI-ARIA tab pattern with roving tabindex and arrow keys.",
    tags: ["keyboard", "panels", "arrow keys", "selected"],
    palette: ["--ads-color-text", "--ads-color-primary", "--ads-color-surface", "--ads-color-border"],
  },
  {
    id: "dialog",
    name: "Dialog",
    category: "Overlay",
    status: "Stable",
    description: "Native modal dialog with labelled title and focus return.",
    tags: ["modal", "confirmation", "escape", "focus"],
    palette: ["--ads-color-surface-raised", "--ads-color-text", "--ads-color-danger", "--ads-color-border"],
  },
];

export function filterComponents(
  items: ComponentIndexItem[],
  query: string,
  category: string,
): ComponentIndexItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const searchable = [
      item.name,
      item.category,
      item.status,
      item.description,
      ...item.tags,
    ]
      .join(" ")
      .toLowerCase();

    return normalizedQuery
      .split(/\s+/)
      .every((term) => searchable.includes(term));
  });
}
