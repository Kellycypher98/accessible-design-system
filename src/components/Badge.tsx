import type { HTMLAttributes, ReactNode } from "react";

export type BadgeTone = "neutral" | "success" | "warning" | "danger" | "info";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  children: ReactNode;
}

/**
 * Status is never carried by colour alone: the visible text is the status,
 * and tone only reinforces it.
 */
export function Badge({ tone = "neutral", className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={["ads-badge", `ads-badge--${tone}`, className]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      <span className="ads-badge__dot" aria-hidden="true" />
      {children}
    </span>
  );
}
