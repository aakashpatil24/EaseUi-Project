import React, { createContext, useContext, useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";

// ==========================================
// ToggleButton & ToggleButtonGroup
// ==========================================
const toggleButtonGroupVariants = cva(
  "inline-flex rounded-lg p-0.5 select-none transition-all",
  {
    variants: {
      variant: {
        outlined:
          "border border-gray-300 dark:border-gray-600 bg-transparent divide-x divide-gray-200 dark:divide-gray-700",
        filled:
          "bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 gap-1",
        soft: "bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 gap-1",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base",
      },
    },
    defaultVariants: {
      variant: "outlined",
      size: "md",
    },
  },
);

const toggleButtonVariants = cva(
  "inline-flex items-center justify-center font-medium transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
  {
    variants: {
      variant: {
        outlined:
          "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 data-[state=on]:bg-indigo-600 data-[state=on]:text-white dark:data-[state=on]:bg-indigo-600 dark:data-[state=on]:text-white",
        filled:
          "rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 data-[state=on]:bg-white data-[state=on]:text-gray-900 data-[state=on]:shadow-sm dark:data-[state=on]:bg-gray-700 dark:data-[state=on]:text-white",
        soft: "rounded-md text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100/70 dark:hover:bg-indigo-900/50 data-[state=on]:bg-indigo-600 data-[state=on]:text-white dark:data-[state=on]:bg-indigo-600 dark:data-[state=on]:text-white data-[state=on]:shadow-sm",
      },
      size: {
        sm: "px-2.5 py-1 text-xs gap-1.5",
        md: "px-3.5 py-1.5 text-sm gap-2",
        lg: "px-4.5 py-2 text-base gap-2.5",
      },
      disabled: {
        true: "opacity-40 cursor-not-allowed pointer-events-none",
        false: "",
      },
    },
    defaultVariants: {
      variant: "outlined",
      size: "md",
      disabled: false,
    },
  },
);

interface ToggleGroupContextValue {
  value: string | number | (string | number)[];
  onValueChange: (val: string | number) => void;
  multiple?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: "outlined" | "filled" | "soft";
  disabled?: boolean;
}

export type ToggleButtonValue = string | number;
export type ToggleButtonGroupValue = ToggleButtonValue | ToggleButtonValue[];
export type ToggleButtonGroupChangeHandler =
  | ((value: ToggleButtonValue) => void)
  | ((value: ToggleButtonValue[]) => void);

const ToggleGroupContext = createContext<ToggleGroupContextValue | null>(null);

export interface ToggleButtonGroupProps
  extends
    Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue">,
    VariantProps<typeof toggleButtonGroupVariants> {
  value?: ToggleButtonGroupValue;
  defaultValue?: ToggleButtonGroupValue;
  onChange?: ToggleButtonGroupChangeHandler;
  multiple?: boolean;
  disabled?: boolean;
  enforceSelection?: boolean;
}

export const ToggleButtonGroup = React.forwardRef<
  HTMLDivElement,
  ToggleButtonGroupProps
>(
  (
    {
      children,
      value: controlledValue,
      defaultValue,
      onChange,
      multiple = false,
      disabled = false,
      enforceSelection = false,
      variant = "outlined",
      size = "md",
      className,
      ...props
    },
    ref,
  ) => {
    const isControlled = controlledValue !== undefined;
    const initial = isControlled
      ? controlledValue
      : defaultValue !== undefined
        ? defaultValue
        : multiple
          ? []
          : "";

    const [internalValue, setInternalValue] = useState<
      string | number | (string | number)[]
    >(initial);

    const currentValue = isControlled ? controlledValue : internalValue;

    const emitChange = (next: ToggleButtonGroupValue) => {
      (onChange as ((value: ToggleButtonGroupValue) => void) | undefined)?.(
        next,
      );
    };

    const handleValueChange = (val: string | number) => {
      if (disabled) return;

      if (multiple) {
        const arr = Array.isArray(currentValue) ? [...currentValue] : [];
        const index = arr.indexOf(val);
        let next: (string | number)[];
        if (index > -1) {
          if (enforceSelection && arr.length === 1) return;
          next = arr.filter((v) => v !== val);
        } else {
          next = [...arr, val];
        }

        if (!isControlled) {
          setInternalValue(next);
        }
        emitChange(next);
      } else {
        if (enforceSelection && currentValue === val) return;
        const next = currentValue === val ? "" : val;
        if (!isControlled) {
          setInternalValue(next);
        }
        emitChange(next);
      }
    };

    return (
      <ToggleGroupContext.Provider
        value={{
          value: currentValue,
          onValueChange: handleValueChange,
          multiple,
          size: size || "md",
          variant: variant || "outlined",
          disabled,
        }}
      >
        <div
          ref={ref}
          role="group"
          className={cn(
            toggleButtonGroupVariants({ variant, size }),
            disabled && "opacity-50 cursor-not-allowed",
            className,
          )}
          {...props}
        >
          {children}
        </div>
      </ToggleGroupContext.Provider>
    );
  },
);
ToggleButtonGroup.displayName = "ToggleButtonGroup";

export interface ToggleButtonProps
  extends
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "disabled">,
    VariantProps<typeof toggleButtonVariants> {
  value: string | number;
  selected?: boolean;
}

export const ToggleButton = React.forwardRef<
  HTMLButtonElement,
  ToggleButtonProps
>(
  (
    {
      value,
      selected: controlledSelected,
      children,
      disabled = false,
      variant: propVariant,
      size: propSize,
      className,
      onClick,
      ...props
    },
    ref,
  ) => {
    const group = useContext(ToggleGroupContext);

    let isSelected = false;
    if (controlledSelected !== undefined) {
      isSelected = controlledSelected;
    } else if (group) {
      if (group.multiple) {
        const arr = Array.isArray(group.value) ? group.value : [];
        isSelected = arr.includes(value);
      } else {
        isSelected = group.value === value;
      }
    }

    const effectiveVariant = propVariant || group?.variant || "outlined";
    const effectiveSize = propSize || group?.size || "md";
    const effectiveDisabled = disabled || group?.disabled || false;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(e);
      if (effectiveDisabled || e.defaultPrevented) return;
      group?.onValueChange(value);
    };

    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={isSelected}
        data-state={isSelected ? "on" : "off"}
        disabled={effectiveDisabled}
        onClick={handleClick}
        className={cn(
          toggleButtonVariants({
            variant: effectiveVariant,
            size: effectiveSize,
            disabled: effectiveDisabled,
          }),
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);
ToggleButton.displayName = "ToggleButton";
