import "./SegmentedPillSelector.scss";

export interface SegmentedPillOption<T extends string | number> {
  value: T;
  label: string;
}

export interface SegmentedPillSelectorProps<T extends string | number> {
  label?: string;
  options: ReadonlyArray<SegmentedPillOption<T>>;
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
  error?: string;
  ariaLabel?: string;
  wrap?: boolean;
  className?: string;
}

/**
 * Reusable segmented pill selector for discrete enum/currency/interval choices.
 */
export default function SegmentedPillSelector<T extends string | number>({
  label,
  options,
  value,
  onChange,
  disabled = false,
  error,
  ariaLabel,
  wrap = false,
  className,
}: SegmentedPillSelectorProps<T>) {
  return (
    <div className={`segmented-pill-selector ${className ?? ""}`}>
      {label && <span className="segmented-pill-selector__label">{label}</span>}

      <div
        className={`segmented-pill-selector__pills ${wrap ? "is-wrapped" : ""} ${error ? "is-invalid" : ""}`}
        role="group"
        aria-label={ariaLabel ?? label}
      >
        {options.map((option) => {
          const isActive = option.value === value;
          return (
            <button
              key={String(option.value)}
              type="button"
              className={`segmented-pill-selector__pill ${isActive ? "is-active" : ""}`}
              aria-pressed={isActive}
              disabled={disabled}
              onClick={() => onChange(option.value)}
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
