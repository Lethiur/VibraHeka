import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import "./QuantityStepper.scss";

export interface QuantityStepperProps {
  value: number;
  min?: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  decreaseAriaLabel?: string;
  increaseAriaLabel?: string;
  inputAriaLabel?: string;
  className?: string;
}

/**
 * Reusable inline numeric quantity stepper with increment/decrement buttons
 * and safe draft normalization on blur.
 */
export default function QuantityStepper({
  value,
  min = 1,
  onChange,
  disabled = false,
  decreaseAriaLabel = "Reducir cantidad",
  increaseAriaLabel = "Aumentar cantidad",
  inputAriaLabel = "Cantidad",
  className,
}: QuantityStepperProps) {
  const [draft, setDraft] = useState<string | null>(null);

  const handleStep = (nextQuantity: number) => {
    setDraft(null);
    onChange(Math.max(min, nextQuantity));
  };

  const handleInputChange = (rawValue: string) => {
    setDraft(rawValue);
    if (rawValue === "") return;
    const parsed = Number(rawValue);
    if (Number.isInteger(parsed) && parsed >= min) {
      onChange(parsed);
    }
  };

  const handleInputBlur = () => {
    if (draft === null) return;
    const parsed = Number(draft);
    setDraft(null);
    if (!Number.isInteger(parsed) || parsed < min) {
      onChange(Math.max(min, value));
    }
  };

  return (
    <div className={`quantity-stepper ${className ?? ""}`.trim()}>
      <button
        type="button"
        className="quantity-stepper__btn"
        aria-label={decreaseAriaLabel}
        disabled={disabled || value <= min}
        onClick={() => handleStep(value - 1)}
      >
        <Minus size={14} aria-hidden="true" />
      </button>

      <input
        type="number"
        min={min}
        step={1}
        className="quantity-stepper__input"
        aria-label={inputAriaLabel}
        value={draft ?? String(value)}
        disabled={disabled}
        onChange={(event) => handleInputChange(event.target.value)}
        onBlur={handleInputBlur}
      />

      <button
        type="button"
        className="quantity-stepper__btn"
        aria-label={increaseAriaLabel}
        disabled={disabled}
        onClick={() => handleStep(value + 1)}
      >
        <Plus size={14} aria-hidden="true" />
      </button>
    </div>
  );
}
