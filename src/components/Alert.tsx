import type { ReactNode } from "react";

export type AlertTone = "info" | "success" | "warning" | "danger";

export interface AlertProps {
  tone?: AlertTone;
  title: string;
  children?: ReactNode;
}

/**
 * Errors and warnings use role="alert" so assistive tech announces them
 * when they appear. Info and success use role="status" (polite) so they
 * do not interrupt. The title text carries the meaning, not the colour.
 */
const TONE_ICON: Record<AlertTone, string> = {
  info: "i",
  success: "✓",
  warning: "!",
  danger: "!",
};

export function Alert({ tone = "info", title, children }: AlertProps) {
  const role = tone === "danger" || tone === "warning" ? "alert" : "status";
  return (
    <div className={`ads-alert ads-alert--${tone}`} role={role}>
      <span className="ads-alert__icon" aria-hidden="true">
        {TONE_ICON[tone]}
      </span>
      <div className="ads-alert__content">
        <p className="ads-alert__title">{title}</p>
        {children ? <div className="ads-alert__body">{children}</div> : null}
      </div>
    </div>
  );
}
