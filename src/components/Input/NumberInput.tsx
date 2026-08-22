import React, { useRef, useState } from "react";
import { Input, type InputProps } from "./Input";

export type NumberInputProps = Omit<InputProps, "type" | "onChange"> & {
  onChange?: (value: number) => void;
  step?: number;
  min?: number;
  max?: number;
};

export const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  (
    { onChange, step = 1, min, max, value, defaultValue, disabled, ...props },
    ref,
  ) => {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const isControlled = value !== undefined;
    const [internalValue, setInternalValue] = useState<number | string>(() =>
      defaultValue === undefined ? 0 : String(defaultValue),
    );

    const clamp = (next: number) =>
      Math.min(
        max ?? Number.POSITIVE_INFINITY,
        Math.max(min ?? Number.NEGATIVE_INFINITY, next),
      );

    const updateValue = (next: number) => {
      const normalized = clamp(next);
      if (!isControlled) setInternalValue(normalized);
      onChange?.(normalized);
    };

    const getCurrentValue = () => {
      const raw = isControlled ? value : internalValue;
      const parsed = Number(raw);
      return Number.isFinite(parsed) ? parsed : (min ?? 0);
    };

    return (
      <div className="flex items-stretch gap-2">
        <div className="flex-1">
          <Input
            {...props}
            ref={(node) => {
              inputRef.current = node;
              if (typeof ref === "function") ref(node);
              else if (ref) ref.current = node;
            }}
            type="number"
            min={min}
            max={max}
            step={step}
            disabled={disabled}
            value={isControlled ? value : internalValue}
            onChange={(event) => {
              const next = event.target.value;
              if (!isControlled) setInternalValue(next);
              const parsed = Number(next);
              if (next !== "" && Number.isFinite(parsed)) onChange?.(parsed);
            }}
          />
        </div>
        <div className="flex flex-col gap-1">
          <button
            type="button"
            aria-label="Increase value"
            disabled={
              disabled || (max !== undefined && getCurrentValue() >= max)
            }
            onClick={() => updateValue(getCurrentValue() + step)}
            className="px-3 py-1 bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100 rounded"
          >
            +
          </button>
          <button
            type="button"
            aria-label="Decrease value"
            disabled={
              disabled || (min !== undefined && getCurrentValue() <= min)
            }
            onClick={() => updateValue(getCurrentValue() - step)}
            className="px-3 py-1 bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100 rounded"
          >
            −
          </button>
        </div>
      </div>
    );
  },
);
NumberInput.displayName = "NumberInput";
