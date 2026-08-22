import React, { useId, useState } from "react";
import { cn } from "@/libs/utils";
import { cva } from "class-variance-authority";

const wrapper = cva("relative w-full");
const inputCls = cva(
  "w-full bg-transparent border-b border-gray-500 pb-2 pt-6 focus:outline-none transition-all",
  {
    variants: {
      size: {
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg",
      },
    },
    defaultVariants: { size: "md" },
  },
);

export interface FloatingLabelProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  label: string;
  size?: "sm" | "md" | "lg";
}

export const FloatingLabelInput = React.forwardRef<
  HTMLInputElement,
  FloatingLabelProps
>(({ label, size = "md", className, id, onChange, ...props }, ref) => {
  const [focused, setFocused] = useState(false);
  const [uncontrolledValue, setUncontrolledValue] = useState(
    String(props.defaultValue ?? ""),
  );
  const generatedId = useId();
  const inputId = id || generatedId;
  const filled =
    props.value !== undefined
      ? String(props.value).length > 0
      : uncontrolledValue.length > 0;
  const shrink = focused || filled;
  return (
    <div className={wrapper()}>
      <input
        id={inputId}
        ref={ref}
        {...props}
        onChange={(event) => {
          if (props.value === undefined)
            setUncontrolledValue(event.target.value);
          onChange?.(event);
        }}
        onFocus={(e) => {
          setFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          props.onBlur?.(e);
        }}
        className={cn(inputCls({ size }), className)}
      />
      <label
        htmlFor={inputId}
        className={cn(
          "absolute left-0 top-2 origin-left text-gray-500 pointer-events-none transform transition-all",
          shrink ? "-translate-y-4 scale-75" : "translate-y-0 scale-100",
        )}
      >
        {label}
      </label>
    </div>
  );
});
FloatingLabelInput.displayName = "FloatingLabelInput";
