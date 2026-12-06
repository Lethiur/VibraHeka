import { useState } from "react";
import "./SegmentedPillSelector.scss";

export interface SegmentedPillOption<T extends string | number> {
  value: T;
  label: string;
}

export interface SegmentedPillSelectorProps<T extends string | number> {
  label?: string;
  name?: string;
  options: ReadonlyArray<SegmentedPillOption<T>>;
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
  disabled?: boolean;
  error?: string;
  ariaLabel?: string;
  wrap?: boolean;
  className?: string;
}

/**
 * Reusable segmented pill selector for discrete enum/currency/interval choices.
 * Supports both controlled (`value` + `onChange`) and uncontrolled (`name` + `defaultValue`)
 * usage with native `FormData`.
 */
export default function SegmentedPillSelector<T extends string | number>({
  label,
  name,
  options,
  value,
  defaultValue,
  onChange,
  disabled = false,
  error,
  ariaLabel,
  wrap = false,
  className,
}: SegmentedPillSelectorProps<T>) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<T>(
    () => (defaultValue !== undefined ? defaultValue : options[0]?.value),
  );
  const currentValue = isControlled ? value : internalValue;

  const handleSelect = (nextValue: T) => {
    if (!isControlled) {
      setInternalValue(nextValue);
    }
    onChange?.(nextValue);
  };

  return (
    <div className={`segmented-pill-selector ${className ?? ""}`}>
      {label && <span className="segmented-pill-selector__label">{label}</span>}

      {name && (
        <input
          type="hidden"
          name={name}
          value={currentValue !== undefined ? String(currentValue) : ""}
        />
      )}

      <div
        className={`segmented-pill-selector__pills ${wrap ? "is-wrapped" : ""} ${error ? "is-invalid" : ""}`}
        role="group"
        aria-label={ariaLabel ?? label}
      >
        {options.map((option) => {
          const isActive = option.value === currentValue;
          return (
            <button
              key={String(option.value)}
              type="button"
              className={`segmented-pill-selector__pill ${isActive ? "is-active" : ""}`}
              aria-pressed={isActive}
              disabled={disabled}
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {error && (
        <div className="segmented-pill-selector__error" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}
