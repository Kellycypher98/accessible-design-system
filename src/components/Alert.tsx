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
export function Alert({ tone = "info", title, children }: AlertProps) {
  const role = tone === "danger" || tone === "warning" ? "alert" : "status";
  return (
    <div className={`ads-alert ads-alert--${tone}`} role={role}>
      <p className="ads-alert__title">{title}</p>
      {children ? <div className="ads-alert__body">{children}</div> : null}
    </div>
  );
}
