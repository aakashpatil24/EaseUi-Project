import React, { useEffect, useRef } from "react";
import { inputVariants, type InputProps } from "./Input";
import { cn } from "@/libs/utils";
import gsap from "gsap";

type Props = InputProps & {
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  iconColor?: string;
  animated?: boolean;
};

export const InputWithIcon = React.forwardRef<HTMLInputElement, Props>(
  (
    {
      icon,
      iconPosition = "left",
      className,
      iconColor = "#9ca3af",
      animated = true,
      label,
      hint,
      error,
      id,
      size = "md",
      tone,
      disabled,
      ...props
    },
    ref,
  ) => {
    const fieldRef = useRef<HTMLDivElement | null>(null);
    const iconRef = useRef<HTMLDivElement | null>(null);
    const generatedId = React.useId();
    const inputId = id || generatedId;

    useEffect(() => {
      if (!animated || !iconRef.current || !fieldRef.current) return;
      const input = fieldRef.current.querySelector("input");

      const handleFocus = () => {
        gsap.to(iconRef.current, {
          scale: 1.15,
          y: 0,
          color: "#3b82f6",
          duration: 0.15,
          ease: "power2.out",
        });
      };
      const handleBlur = () => {
        gsap.to(iconRef.current, {
          scale: 1,
          y: 0,
          color: iconColor,
          duration: 0.25,
          ease: "power2.out",
        });
      };

      input?.addEventListener("focus", handleFocus);
      input?.addEventListener("blur", handleBlur);

      return () => {
        input?.removeEventListener("focus", handleFocus);
        input?.removeEventListener("blur", handleBlur);
      };
    }, [animated, iconColor]);

    const paddingClass = icon
      ? iconPosition === "left"
        ? "pl-12"
        : "pr-12"
      : "";

    return (
      <div className="flex flex-col gap-1 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {label}
          </label>
        )}

        {/* Icons are positioned relative to this wrapper, which contains
            only the <input> itself, so they stay vertically centered
            regardless of whether a label/hint/error is rendered. */}
        <div ref={fieldRef} className="relative w-full">
          {icon && iconPosition === "left" && (
            <div
              ref={iconRef}
              className={cn(
                "absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-all duration-200 pointer-events-none",
                animated && "will-change-transform will-change-color",
              )}
              style={{ color: iconColor }}
            >
              {icon}
            </div>
          )}

          <input
            id={inputId}
            ref={ref}
            disabled={disabled}
            className={cn(
              inputVariants({ size, tone, disabled }),
              "rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 shadow-sm hover:border-gray-400 dark:hover:border-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900 transition-all duration-200",
              paddingClass,
              className,
            )}
            {...props}
          />

          {icon && iconPosition === "right" && (
            <div
              ref={iconRef}
              className={cn(
                "absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition-all duration-200 pointer-events-none",
                animated && "will-change-transform will-change-color",
              )}
              style={{ color: iconColor }}
            >
              {icon}
            </div>
          )}
        </div>

        {error ? (
          <p className="text-sm text-red-500 dark:text-red-400">{error}</p>
        ) : hint ? (
          <p className="text-sm text-gray-500 dark:text-gray-400">{hint}</p>
        ) : null}
      </div>
    );
  },
);

InputWithIcon.displayName = "InputWithIcon";
