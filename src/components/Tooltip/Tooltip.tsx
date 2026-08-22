import React, { useState, useRef, useEffect, useId, useCallback } from "react";
import { createPortal } from "react-dom";
import { cva } from "class-variance-authority";
import { cn } from "@/libs/utils";

const tooltipVariants = cva(
  "absolute z-50 rounded-md font-medium pointer-events-none transition-all duration-200 shadow-md whitespace-nowrap",
  {
    variants: {
      variant: {
        dark: "bg-gray-900 text-white border border-gray-800 shadow-lg",
        light: "bg-white text-gray-900 border border-gray-200 shadow-lg",
        primary: "bg-indigo-600 text-white shadow-indigo-500/20",
        outline: "bg-white text-gray-800 border-2 border-indigo-600 shadow-sm",
        glass:
          "backdrop-blur-md bg-white/20 text-gray-900 dark:text-white border border-white/20 shadow-lg",
      },
      size: {
        sm: "px-2 py-1 text-xs",
        md: "px-3 py-1.5 text-sm",
        lg: "px-4 py-2 text-base",
      },
      position: {
        top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
        bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
        left: "right-full top-1/2 -translate-y-1/2 mr-2",
        right: "left-full top-1/2 -translate-y-1/2 ml-2",
      },
    },
    defaultVariants: {
      variant: "dark",
      size: "md",
      position: "top",
    },
  },
);

const arrowVariants = cva("absolute w-2 h-2 rotate-45 pointer-events-none", {
  variants: {
    variant: {
      dark: "bg-gray-900",
      light: "bg-white border-gray-200",
      primary: "bg-indigo-600",
      outline: "bg-white border-indigo-600",
      glass: "bg-white/20",
    },
    position: {
      top: "top-full left-1/2 -translate-x-1/2 -mt-1",
      bottom: "bottom-full left-1/2 -translate-x-1/2 -mb-1",
      left: "left-full top-1/2 -translate-y-1/2 -ml-1",
      right: "right-full top-1/2 -translate-y-1/2 -mr-1",
    },
  },
  defaultVariants: {
    variant: "dark",
    position: "top",
  },
});

export interface TooltipProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "content"
> {
  variant?: "dark" | "light" | "primary" | "outline" | "glass";
  size?: "sm" | "md" | "lg";
  position?: "top" | "bottom" | "left" | "right";
  content: React.ReactNode;
  children: React.ReactNode;
  arrow?: boolean;
  delay?: number;
  trigger?: "hover" | "click" | "focus";
  disabled?: boolean;
}

export const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  (
    {
      content,
      children,
      variant,
      size,
      position = "top",
      arrow = true,
      delay = 100,
      trigger = "hover",
      disabled = false,
      className,
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      onClick,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const [isVisible, setIsVisible] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const tooltipRef = useRef<HTMLDivElement | null>(null);
    const tooltipId = useId();
    const [coordinates, setCoordinates] = useState({ top: 0, left: 0 });

    const updatePosition = useCallback(() => {
      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      const gap = 8;
      const next =
        position === "bottom"
          ? { top: rect.bottom + gap, left: rect.left + rect.width / 2 }
          : position === "left"
            ? { top: rect.top + rect.height / 2, left: rect.left - gap }
            : position === "right"
              ? { top: rect.top + rect.height / 2, left: rect.right + gap }
              : { top: rect.top - gap, left: rect.left + rect.width / 2 };
      setCoordinates(next);
    }, [position]);

    const show = () => {
      if (disabled) return;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setIsVisible(true), delay);
    };

    const hide = () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setIsVisible(false);
    };

    const toggle = () => {
      if (disabled) return;
      setIsVisible((prev) => !prev);
    };

    useEffect(
      () => () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
      },
      [],
    );

    useEffect(() => {
      if (!isVisible) return;
      updatePosition();
      const handleDismiss = (event: KeyboardEvent) => {
        if (event.key === "Escape") hide();
      };
      const handleOutsideClick = (event: MouseEvent) => {
        const target = event.target as Node;
        if (
          trigger === "click" &&
          !wrapperRef.current?.contains(target) &&
          !tooltipRef.current?.contains(target)
        ) {
          hide();
        }
      };
      window.addEventListener("scroll", updatePosition, true);
      window.addEventListener("resize", updatePosition);
      document.addEventListener("keydown", handleDismiss);
      document.addEventListener("mousedown", handleOutsideClick);
      return () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        window.removeEventListener("scroll", updatePosition, true);
        window.removeEventListener("resize", updatePosition);
        document.removeEventListener("keydown", handleDismiss);
        document.removeEventListener("mousedown", handleOutsideClick);
      };
    }, [isVisible, trigger, updatePosition]);

    const triggerProps: React.HTMLAttributes<HTMLElement> = {};
    if (trigger === "hover") {
      triggerProps.onMouseEnter = (event) => {
        onMouseEnter?.(event as React.MouseEvent<HTMLDivElement>);
        show();
      };
      triggerProps.onMouseLeave = (event) => {
        onMouseLeave?.(event as React.MouseEvent<HTMLDivElement>);
        hide();
      };
      triggerProps.onFocus = (event) => {
        onFocus?.(event as React.FocusEvent<HTMLDivElement>);
        show();
      };
      triggerProps.onBlur = (event) => {
        onBlur?.(event as React.FocusEvent<HTMLDivElement>);
        hide();
      };
    } else if (trigger === "click") {
      triggerProps.onClick = (event) => {
        onClick?.(event as React.MouseEvent<HTMLDivElement>);
        if (!event.defaultPrevented) toggle();
      };
    } else if (trigger === "focus") {
      triggerProps.onFocus = (event) => {
        onFocus?.(event as React.FocusEvent<HTMLDivElement>);
        show();
      };
      triggerProps.onBlur = (event) => {
        onBlur?.(event as React.FocusEvent<HTMLDivElement>);
        hide();
      };
    }

    return (
      <div
        ref={(node) => {
          wrapperRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className="relative inline-flex items-center justify-center"
        aria-describedby={isVisible ? tooltipId : undefined}
        onKeyDown={onKeyDown}
        {...triggerProps}
        {...props}
      >
        {children}

        {isVisible &&
          content &&
          typeof document !== "undefined" &&
          createPortal(
            <div
              ref={tooltipRef}
              id={tooltipId}
              role="tooltip"
              aria-hidden={!isVisible}
              style={{
                position: "fixed",
                top: coordinates.top,
                left: coordinates.left,
                transform:
                  position === "top"
                    ? "translate(-50%, -100%)"
                    : position === "bottom"
                      ? "translate(-50%, 0)"
                      : position === "left"
                        ? "translate(-100%, -50%)"
                        : "translate(0, -50%)",
              }}
              className={cn(
                tooltipVariants({ variant, size, position: null }),
                "animate-fadeIn",
                className,
              )}
            >
              {content}
              {arrow && (
                <span
                  className={cn(arrowVariants({ variant, position }))}
                  aria-hidden="true"
                />
              )}
            </div>,
            document.body,
          )}
      </div>
    );
  },
);

Tooltip.displayName = "Tooltip";
