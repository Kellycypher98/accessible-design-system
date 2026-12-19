import type { HTMLAttributes, ReactNode } from "react";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  title?: string;
  /** Heading level for the card title, so pages keep a logical outline. */
  headingLevel?: 2 | 3 | 4;
  children: ReactNode;
  footer?: ReactNode;
}

export function Card({
  title,
  headingLevel = 3,
  children,
  footer,
  className,
  ...rest
}: CardProps) {
  const Heading = `h${headingLevel}` as "h2" | "h3" | "h4";
  return (
    <section
      className={["ads-card", className].filter(Boolean).join(" ")}
      {...rest}
    >
      {title ? <Heading className="ads-card__title">{title}</Heading> : null}
      <div className="ads-card__body">{children}</div>
      {footer ? <div className="ads-card__footer">{footer}</div> : null}
    </section>
  );
}
