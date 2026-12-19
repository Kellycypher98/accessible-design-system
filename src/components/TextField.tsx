"use client";

import { forwardRef, useId, type InputHTMLAttributes } from "react";

export interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  label: string;
  hint?: string;
  error?: string;
  id?: string;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField({ label, hint, error, id, required, ...rest }, ref) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const hintId = hint ? `${inputId}-hint` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

    return (
      <div className="ads-field">
        <label className="ads-field__label" htmlFor={inputId}>
          {label}
          {required ? (
            <span className="ads-field__required" aria-hidden="true">
              {" *"}
            </span>
          ) : null}
        </label>
        {hint ? (
          <p className="ads-field__hint" id={hintId}>
            {hint}
          </p>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          className="ads-field__input"
          required={required}
          aria-required={required || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...rest}
        />
        {error ? (
          <p className="ads-field__error" id={errorId}>
            <span className="ads-field__error-icon" aria-hidden="true">
              !
            </span>
            <span>{error}</span>
          </p>
        ) : null}
      </div>
    );
  },
);
