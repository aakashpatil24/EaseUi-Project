import React, { useId, useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";

// ==========================================
// Toggle (Switch) Variants
// ==========================================
const switchTrackVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-gray-300 dark:bg-gray-600 data-[state=checked]:bg-indigo-600 dark:data-[state=checked]:bg-indigo-600",
        success:
          "bg-gray-300 dark:bg-gray-600 data-[state=checked]:bg-emerald-600 dark:data-[state=checked]:bg-emerald-500",
        danger:
          "bg-gray-300 dark:bg-gray-600 data-[state=checked]:bg-rose-600 dark:data-[state=checked]:bg-rose-500",
        dark: "bg-gray-300 dark:bg-gray-600 data-[state=checked]:bg-gray-900 dark:data-[state=checked]:bg-gray-100 dark:data-[state=checked]:text-gray-900",
      },
      size: {
        sm: "h-5 w-9 p-0.5",
        md: "h-6 w-11 p-0.5",
        lg: "h-7 w-14 p-1",
      },
      disabled: {
        true: "opacity-50 cursor-not-allowed",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      disabled: false,
    },
  },
);

const switchThumbVariants = cva(
  "pointer-events-none flex items-center justify-center rounded-full bg-white shadow-md ring-0 transition-transform duration-200 ease-in-out dark:bg-white text-gray-700",
  {
    variants: {
      size: {
        sm: "h-4 w-4 data-[state=checked]:translate-x-4",
        md: "h-5 w-5 data-[state=checked]:translate-x-5",
        lg: "h-5 w-5 data-[state=checked]:translate-x-7",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export interface ToggleProps
  extends
    Omit<
      React.ButtonHTMLAttributes<HTMLButtonElement>,
      "onChange" | "value" | "disabled"
    >,
    VariantProps<typeof switchTrackVariants> {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: React.ReactNode;
  description?: React.ReactNode;
  labelPosition?: "left" | "right";
  thumbIcon?: React.ReactNode | ((checked: boolean) => React.ReactNode);
  disabled?: boolean;
}

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (
    {
      checked: controlledChecked,
      defaultChecked = false,
      onChange,
      variant = "primary",
      size = "md",
      disabled = false,
      label,
      description,
      labelPosition = "right",
      thumbIcon,
      className,
      id,
      onClick,
      ...props
    },
    ref,
  ) => {
    const isControlled = controlledChecked !== undefined;
    const [internalChecked, setInternalChecked] = useState(defaultChecked);
    const isChecked = isControlled ? controlledChecked : internalChecked;
    const generatedId = useId();
    const switchId = id || generatedId;

    const handleToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      if (disabled) return;
      const nextChecked = !isChecked;
      if (!isControlled) {
        setInternalChecked(nextChecked);
      }
      onChange?.(nextChecked);
    };

    const renderedIcon =
      typeof thumbIcon === "function" ? thumbIcon(isChecked) : thumbIcon;

    const button = (
      <button
        id={switchId}
        ref={ref}
        type="button"
        role="switch"
        aria-checked={isChecked}
        data-state={isChecked ? "checked" : "unchecked"}
        disabled={disabled}
        onClick={handleToggle}
        className={cn(
          switchTrackVariants({ variant, size, disabled }),
          className,
        )}
        {...props}
      >
        <span
          data-state={isChecked ? "checked" : "unchecked"}
          className={cn(switchThumbVariants({ size }))}
        >
          {renderedIcon && (
            <span className="text-[10px] leading-none flex items-center justify-center">
              {renderedIcon}
            </span>
          )}
        </span>
      </button>
    );

    if (!label && !description) {
      return button;
    }

    return (
      <div
        className={cn(
          "inline-flex items-center gap-3 select-none",
          disabled && "opacity-60 cursor-not-allowed",
        )}
      >
        {labelPosition === "left" && (
          <div className="flex flex-col text-right">
            {label && (
              <label
                htmlFor={switchId}
                className="text-sm font-medium text-gray-900 dark:text-gray-100 cursor-pointer"
              >
                {label}
              </label>
            )}
            {description && (
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {description}
              </span>
            )}
          </div>
        )}

        {button}

        {labelPosition === "right" && (
          <div className="flex flex-col text-left">
            {label && (
              <label
                htmlFor={switchId}
                className="text-sm font-medium text-gray-900 dark:text-gray-100 cursor-pointer"
              >
                {label}
              </label>
            )}
            {description && (
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {description}
              </span>
            )}
          </div>
        )}
      </div>
    );
  },
);

Toggle.displayName = "Toggle";
