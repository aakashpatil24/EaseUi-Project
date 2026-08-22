import React, { useState, useRef, useId } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";

const sliderTrackVariants = cva(
  "relative w-full rounded-full transition-all select-none cursor-pointer",
  {
    variants: {
      size: {
        sm: "h-1",
        md: "h-2",
        lg: "h-3",
      },
      disabled: {
        true: "opacity-40 cursor-not-allowed",
        false: "",
      },
    },
    defaultVariants: {
      size: "md",
      disabled: false,
    },
  }
);

const sliderColorVariants = cva("", {
  variants: {
    variant: {
      primary: "bg-indigo-600 text-indigo-600 border-indigo-600 focus:ring-indigo-300 dark:focus:ring-indigo-900",
      success: "bg-emerald-600 text-emerald-600 border-emerald-600 focus:ring-emerald-300 dark:focus:ring-emerald-900",
      danger: "bg-rose-600 text-rose-600 border-rose-600 focus:ring-rose-300 dark:focus:ring-rose-900",
      dark: "bg-gray-900 text-gray-900 border-gray-900 dark:bg-gray-100 dark:text-gray-100 dark:border-gray-100 focus:ring-gray-400",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

const thumbSizeVariants = cva(
  "absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full bg-white dark:bg-gray-100 shadow-md border-2 transition-transform duration-100 focus:outline-none focus:scale-125 focus:ring-4 cursor-grab active:cursor-grabbing",
  {
    variants: {
      size: {
        sm: "h-3.5 w-3.5",
        md: "h-5 w-5",
        lg: "h-6 w-6",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

export interface SliderMark {
  value: number;
  label?: React.ReactNode;
}

export type SliderValue = number | [number, number];
export type SliderChangeHandler =
  | ((value: number) => void)
  | ((value: [number, number]) => void);

export interface SliderProps
  extends Omit<
      React.HTMLAttributes<HTMLDivElement>,
      "onChange" | "defaultValue" | "value"
    >,
    VariantProps<typeof sliderColorVariants>,
    VariantProps<typeof sliderTrackVariants> {
  value?: SliderValue;
  defaultValue?: SliderValue;
  onChange?: SliderChangeHandler;
  min?: number;
  max?: number;
  step?: number;
  marks?: boolean | SliderMark[];
  tooltip?: "auto" | "always" | "none";
  valueLabelFormat?: (val: number) => React.ReactNode;
  label?: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
}

export const Slider = React.forwardRef<HTMLDivElement, SliderProps>(
  (
    {
      value: controlledValue,
      defaultValue,
      onChange,
      min = 0,
      max = 100,
      step = 1,
      marks = false,
      tooltip = "auto",
      valueLabelFormat = (v) => v,
      label,
      hint,
      error,
      variant = "primary",
      size = "md",
      disabled = false,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const isControlled = controlledValue !== undefined;
    const isRange = Array.isArray(controlledValue) || Array.isArray(defaultValue);

    const initialValue: SliderValue = isRange
      ? Array.isArray(defaultValue)
        ? defaultValue
        : [min, max]
      : typeof defaultValue === "number"
      ? defaultValue
      : min;

    const [internalValue, setInternalValue] = useState<SliderValue>(initialValue);
    const rawCurrentValue = isControlled ? controlledValue! : internalValue;

    const [activeThumb, setActiveThumb] = useState<number | null>(null);
    const [isHovered, setIsHovered] = useState(false);
    const trackRef = useRef<HTMLDivElement | null>(null);
    const generatedId = useId();
    const sliderId = id || generatedId;
    const labelId = `${sliderId}-label`;
    const normalizedMax = max > min ? max : min + 1;
    const normalizedStep = Number.isFinite(step) && step > 0 ? step : 1;

    const clamp = (val: number) => Math.min(normalizedMax, Math.max(min, val));
    const roundToStep = (val: number) => {
      const stepsCount = Math.round((val - min) / normalizedStep);
      return clamp(min + stepsCount * normalizedStep);
    };
    const currentValue: SliderValue = Array.isArray(rawCurrentValue)
      ? [
          clamp(Math.min(rawCurrentValue[0], rawCurrentValue[1])),
          clamp(Math.max(rawCurrentValue[0], rawCurrentValue[1])),
        ]
      : clamp(rawCurrentValue);

    const getPercentage = (val: number) =>
      ((clamp(val) - min) / (normalizedMax - min)) * 100;

    const emitChange = (next: SliderValue) => {
      (onChange as ((value: SliderValue) => void) | undefined)?.(next);
    };

    const getValueFromPointer = (clientX: number) => {
      if (!trackRef.current) return min;
      const rect = trackRef.current.getBoundingClientRect();
      const ratio = Math.max(
        0,
        Math.min(1, (clientX - rect.left) / rect.width),
      );
      return roundToStep(min + ratio * (normalizedMax - min));
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (disabled) return;
      const clickedVal = getValueFromPointer(e.clientX);

      if (isRange && Array.isArray(currentValue)) {
        const [low, high] = currentValue;
        const distLow = Math.abs(clickedVal - low);
        const distHigh = Math.abs(clickedVal - high);
        const thumbIndex = distLow <= distHigh ? 0 : 1;
        setActiveThumb(thumbIndex);

        let nextRange: [number, number];
        if (thumbIndex === 0) {
          nextRange = [Math.min(clickedVal, high), high];
        } else {
          nextRange = [low, Math.max(clickedVal, low)];
        }

        if (!isControlled) setInternalValue(nextRange);
        emitChange(nextRange);
      } else {
        setActiveThumb(0);
        if (!isControlled) setInternalValue(clickedVal);
        emitChange(clickedVal);
      }

      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (activeThumb === null || disabled) return;
      const moveVal = getValueFromPointer(e.clientX);

      if (isRange && Array.isArray(currentValue)) {
        const [low, high] = currentValue;
        let nextRange: [number, number];
        if (activeThumb === 0) {
          nextRange = [Math.min(moveVal, high), high];
        } else {
          nextRange = [low, Math.max(moveVal, low)];
        }

        if (!isControlled) setInternalValue(nextRange);
        emitChange(nextRange);
      } else {
        if (!isControlled) setInternalValue(moveVal);
        emitChange(moveVal);
      }
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
      setActiveThumb(null);
      try {
        (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
      } catch {
        // Capture can already be released when a pointer is cancelled.
      }
    };

    // Keyboard navigation
    const handleKeyDown = (thumbIndex: number, e: React.KeyboardEvent) => {
      if (disabled) return;
      let delta = 0;
      if (e.key === "ArrowRight" || e.key === "ArrowUp") delta = normalizedStep;
      else if (e.key === "ArrowLeft" || e.key === "ArrowDown") delta = -normalizedStep;
      else if (e.key !== "Home" && e.key !== "End") return;

      e.preventDefault();

      if (isRange && Array.isArray(currentValue)) {
        const [low, high] = currentValue;
        let nextRange: [number, number];
        if (thumbIndex === 0) {
          const nextLow = e.key === "Home" ? min : e.key === "End" ? high : clamp(roundToStep(low + delta));
          nextRange = [Math.min(nextLow, high), high];
        } else {
          const nextHigh = e.key === "Home" ? low : e.key === "End" ? normalizedMax : clamp(roundToStep(high + delta));
          nextRange = [low, Math.max(nextHigh, low)];
        }

        if (!isControlled) setInternalValue(nextRange);
        emitChange(nextRange);
      } else {
        const singleVal = typeof currentValue === "number" ? currentValue : min;
        const nextVal = e.key === "Home" ? min : e.key === "End" ? normalizedMax : clamp(roundToStep(singleVal + delta));
        if (!isControlled) setInternalValue(nextVal);
        emitChange(nextVal);
      }
    };

    // Calculate marks
    let renderedMarks: SliderMark[] = [];
    if (Array.isArray(marks)) {
      renderedMarks = marks;
    } else if (marks === true) {
      const count = Math.min(20, Math.floor((normalizedMax - min) / normalizedStep));
      for (let i = 0; i <= count; i++) {
        renderedMarks.push({ value: min + i * normalizedStep });
      }
    }

    // Positions
    const valuesArray = isRange && Array.isArray(currentValue)
      ? currentValue
      : [typeof currentValue === "number" ? currentValue : min];

    const lowPercent = getPercentage(valuesArray[0]);
    const highPercent = isRange ? getPercentage(valuesArray[1]) : lowPercent;

    const showTooltip =
      tooltip === "always" ||
      (tooltip === "auto" && (activeThumb !== null || isHovered));

    return (
      <div
        ref={ref}
        className={cn("flex flex-col gap-2 w-full py-2 select-none", className)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        {...props}
      >
        {label && (
          <div className="flex items-center justify-between">
            <span
              id={labelId}
              className="text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              {label}
            </span>
            <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
              {isRange && Array.isArray(currentValue)
                ? `${valueLabelFormat(currentValue[0])} – ${valueLabelFormat(
                    currentValue[1],
                  )}`
                : valueLabelFormat(
                    typeof currentValue === "number" ? currentValue : min,
                  )}
            </span>
          </div>
        )}

        <div
          ref={trackRef}
          id={sliderId}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={cn(
            sliderTrackVariants({ size, disabled }),
            "bg-gray-200 dark:bg-gray-700 my-2",
          )}
        >
          {/* Active Filled Range Bar */}
          <div
            className={cn(
              "absolute top-0 bottom-0 rounded-full transition-all",
              sliderColorVariants({ variant }),
            )}
            style={{
              left: isRange ? `${lowPercent}%` : "0%",
              width: isRange
                ? `${Math.max(0, highPercent - lowPercent)}%`
                : `${lowPercent}%`,
            }}
          />

          {/* Stepped Marks / Dots */}
          {renderedMarks.map((m) => {
            const mPercent = getPercentage(m.value);
            const isInside = isRange
              ? m.value >= valuesArray[0] && m.value <= valuesArray[1]
              : m.value <= valuesArray[0];

            return (
              <span
                key={m.value}
                style={{ left: `${mPercent}%` }}
                className={cn(
                  "absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full pointer-events-none transition-colors",
                  isInside
                    ? "bg-white dark:bg-gray-900"
                    : "bg-gray-400 dark:bg-gray-500",
                )}
              />
            );
          })}

          {/* Thumbs */}
          {valuesArray.map((val, idx) => {
            const percent = getPercentage(val);
            const isThumbActive = activeThumb === idx;

            return (
              <div
                key={idx}
                role="slider"
                tabIndex={disabled ? -1 : 0}
                aria-valuenow={val}
                aria-valuemin={min}
                aria-valuemax={normalizedMax}
                aria-labelledby={label ? labelId : undefined}
                aria-label={
                  label
                    ? undefined
                    : isRange
                      ? idx === 0
                        ? "Minimum value"
                        : "Maximum value"
                      : "Value"
                }
                aria-valuetext={String(valueLabelFormat(val))}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                style={{ left: `${percent}%` }}
                className={cn(
                  thumbSizeVariants({ size }),
                  sliderColorVariants({ variant }),
                  isThumbActive && "scale-125 ring-4",
                )}
              >
                {/* Floating Value Tooltip */}
                {showTooltip && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-0.5 rounded text-xs font-semibold bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 shadow-md whitespace-nowrap pointer-events-none animate-fadeIn">
                    {valueLabelFormat(val)}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mark Labels Below Track */}
        {renderedMarks.some((m) => m.label) && (
          <div className="relative w-full h-4 text-xs text-gray-500 dark:text-gray-400 mt-1">
            {renderedMarks
              .filter((m) => m.label !== undefined)
              .map((m) => (
                <span
                  key={m.value}
                  style={{ left: `${getPercentage(m.value)}%` }}
                  className="absolute -translate-x-1/2"
                >
                  {m.label}
                </span>
              ))}
          </div>
        )}

        {error ? (
          <p className="text-sm text-red-500 dark:text-red-400">{error}</p>
        ) : hint ? (
          <p className="text-sm text-gray-500 dark:text-gray-400">{hint}</p>
        ) : null}
      </div>
    );
  }
);

Slider.displayName = "Slider";
