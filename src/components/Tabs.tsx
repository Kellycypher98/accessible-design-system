"use client";

import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { nextTabIndex } from "@/lib/tabs";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export interface TabsProps {
  label: string;
  items: TabItem[];
  defaultSelectedId?: string;
}

/**
 * WAI-ARIA tabs pattern with automatic activation: one tab in the tab
 * order (roving tabindex), arrow keys move and select, Home/End jump.
 */
export function Tabs({ label, items, defaultSelectedId }: TabsProps) {
  const baseId = useId();
  const initial =
    items.findIndex((item) => item.id === defaultSelectedId) >= 0
      ? items.findIndex((item) => item.id === defaultSelectedId)
      : 0;
  const [selectedIndex, setSelectedIndex] = useState(initial);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const tabId = (item: TabItem) => `${baseId}-tab-${item.id}`;
  const panelId = (item: TabItem) => `${baseId}-panel-${item.id}`;

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = nextTabIndex(event.key, index, items.length);
    if (next === null) return;
    event.preventDefault();
    setSelectedIndex(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="ads-tabs">
      <div className="ads-tabs__list" role="tablist" aria-label={label}>
        {items.map((item, index) => {
          const selected = index === selectedIndex;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={tabId(item)}
              aria-selected={selected}
              aria-controls={panelId(item)}
              tabIndex={selected ? 0 : -1}
              className="ads-tabs__tab"
              data-selected={selected}
              onClick={() => setSelectedIndex(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item, index) => (
        <div
          key={item.id}
          role="tabpanel"
          id={panelId(item)}
          aria-labelledby={tabId(item)}
          hidden={index !== selectedIndex}
          tabIndex={0}
          className="ads-tabs__panel"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
