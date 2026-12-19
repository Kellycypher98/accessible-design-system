"use client";

import { useId } from "react";

export interface SwitchProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  id?: string;
}

/**
 * A real <button role="switch">, so Space and Enter work natively and
 * aria-checked always matches the visual state.
 */
export function Switch({
  label,
  description,
  checked,
  onChange,
  disabled = false,
  id,
}: SwitchProps) {
  const generatedId = useId();
  const switchId = id ?? generatedId;
  const descriptionId = description ? `${switchId}-description` : undefined;

  return (
    <div className="ads-switch-row">
      <button
        type="button"
        id={switchId}
        role="switch"
        aria-checked={checked}
        aria-describedby={descriptionId}
        disabled={disabled}
        className="ads-switch"
        data-checked={checked}
        onClick={() => onChange(!checked)}
      >
        <span className="ads-switch__thumb" aria-hidden="true" />
      </button>
      <div>
        <label className="ads-switch__label" htmlFor={switchId}>
          {label}
        </label>
        {description ? (
          <p className="ads-switch__description" id={descriptionId}>
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
