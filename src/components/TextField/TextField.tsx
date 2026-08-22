import React, { useEffect, useState, useRef, useId } from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/libs/utils";
import { Copy, Check, X } from "lucide-react";

const textFieldVariants = cva(
  "w-full flex items-center transition-all duration-150 rounded-md focus-within:ring-2",
  {
    variants: {
      variant: {
        outlined:
          "border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus-within:border-indigo-600 focus-within:ring-indigo-200 dark:focus-within:ring-indigo-900 shadow-xs",
        filled:
          "bg-gray-100 dark:bg-gray-700/80 border-b-2 border-gray-400 dark:border-gray-500 rounded-b-none focus-within:border-indigo-600 text-gray-900 dark:text-gray-100 focus-within:ring-0",
        standard:
          "bg-transparent border-b border-gray-300 dark:border-gray-600 rounded-none px-0 focus-within:border-indigo-600 text-gray-900 dark:text-gray-100 focus-within:ring-0",
        soft:
          "bg-gray-100 dark:bg-gray-800 border border-transparent text-gray-900 dark:text-gray-100 focus-within:bg-white dark:focus-within:bg-gray-700 focus-within:border-indigo-600 focus-within:ring-indigo-200 dark:focus-within:ring-indigo-900",
      },
      size: {
        sm: "px-2.5 py-1 text-sm",
        md: "px-3.5 py-2 text-base",
        lg: "px-4 py-2.5 text-lg",
      },
      disabled: {
        true: "opacity-60 cursor-not-allowed bg-gray-100 dark:bg-gray-800",
        false: "",
      },
    },
    defaultVariants: {
      variant: "outlined",
      size: "md",
      disabled: false,
    },
  }
);

export type TruncateMode = "none" | "end" | "middle" | "start";

export interface CopyableConfig {
  /** The explicit text to copy if different from input value */
  text?: string;
  /** Callback fired after successful copy */
  onCopy?: (copiedText: string) => void;
  /** Feedback duration in milliseconds */
  timeout?: number;
}

export interface TextFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "prefix" | "disabled"> {
  variant?: "outlined" | "filled" | "standard" | "soft";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  label?: string;
  hint?: string;
  error?: string;
  /** Leading prefix element or text */
  prefix?: React.ReactNode;
  /** Trailing suffix element or text */
  suffix?: React.ReactNode;
  /** Enables copy-to-clipboard button or accepts a custom configuration */
  copyable?: boolean | CopyableConfig;
  /** Truncation mode for long strings (tokens, hashes, keys, URLs) */
  truncate?: TruncateMode | boolean;
  /** Number of leading/trailing characters to keep when truncate="middle" */
  truncateChars?: { start?: number; end?: number };
  /** Shows a clear button when input has value */
  clearable?: boolean;
  /** Callback fired when clear button is pressed */
  onClear?: () => void;
}

/** Utility to truncate middle of a string: e.g. "0x1234...5678" */
export function truncateMiddle(
  str: string,
  startLength = 6,
  endLength = 4
): string {
  if (!str || str.length <= startLength + endLength + 3) return str;
  return `${str.slice(0, startLength)}...${str.slice(-endLength)}`;
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      label,
      hint,
      error,
      prefix,
      suffix,
      copyable = false,
      truncate = "none",
      truncateChars = { start: 6, end: 4 },
      clearable = false,
      onClear,
      variant = "outlined",
      size = "md",
      disabled = false,
      readOnly = false,
      className,
      value,
      defaultValue,
      onChange,
      onFocus,
      onBlur,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = useId();
    const effectiveId = id || inputId;

    const [copied, setCopied] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [internalValue, setInternalValue] = useState<string>(
      (defaultValue as string) ?? ""
    );

    const isControlled = value !== undefined;
    const rawValue = isControlled ? String(value ?? "") : internalValue;

    const inputRef = useRef<HTMLInputElement | null>(null);
    const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(
      () => () => {
        if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      },
      [],
    );

    // Compute copyable configuration
    const copyConfig: CopyableConfig | null =
      copyable === true
        ? {}
        : typeof copyable === "object"
        ? copyable
        : null;

    const handleCopy = async (e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();
      const textToCopy = copyConfig?.text ?? rawValue;
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        copyConfig?.onCopy?.(textToCopy);
        if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
        copyTimerRef.current = setTimeout(
          () => setCopied(false),
          copyConfig?.timeout ?? 2000,
        );
      } catch (err) {
        console.error("Failed to copy text:", err);
      }
    };

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!isControlled) {
        setInternalValue("");
      }
      onClear?.();
      if (inputRef.current) {
        const nativeSetter = Object.getOwnPropertyDescriptor(
          window.HTMLInputElement.prototype,
          "value"
        )?.set;
        nativeSetter?.call(inputRef.current, "");
        const ev = new Event("input", { bubbles: true });
        inputRef.current.dispatchEvent(ev);
      }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) {
        setInternalValue(e.target.value);
      }
      onChange?.(e);
    };

    // Determine how display text is rendered when truncated
    const truncateMode: TruncateMode =
      truncate === true ? "end" : truncate === false ? "none" : truncate;

    // Truncate middle string when not actively focused or when read-only
    const showMiddleTruncation =
      truncateMode === "middle" && (!isFocused || readOnly) && Boolean(rawValue);

    const displayValue = showMiddleTruncation
      ? truncateMiddle(
          rawValue,
          truncateChars.start ?? 6,
          truncateChars.end ?? 4
        )
      : rawValue;

    return (
      <div className="flex flex-col gap-1 w-full">
        {label && (
          <label
            htmlFor={effectiveId}
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {label}
          </label>
        )}

        <div
          className={cn(
            textFieldVariants({ variant, size, disabled }),
            error &&
              "border-red-400 dark:border-red-500 focus-within:ring-red-200 dark:focus-within:ring-red-900",
            className
          )}
        >
          {prefix && (
            <div className="flex items-center pr-2 text-gray-400 dark:text-gray-500 shrink-0 select-none">
              {prefix}
            </div>
          )}

          <div className="relative min-w-0 flex-1">
            <input
              id={effectiveId}
              ref={(node) => {
                inputRef.current = node;
                if (typeof ref === "function") ref(node);
                else if (ref)
                  (ref as React.MutableRefObject<HTMLInputElement | null>).current =
                    node;
              }}
              disabled={disabled}
              readOnly={readOnly}
              value={rawValue}
              onChange={handleChange}
              onFocus={(event) => {
                setIsFocused(true);
                onFocus?.(event);
              }}
              onBlur={(event) => {
                setIsFocused(false);
                onBlur?.(event);
              }}
              className={cn(
                "w-full bg-transparent focus:outline-none placeholder:text-gray-400 dark:placeholder:text-gray-500",
                truncateMode === "end" && "truncate",
                truncateMode === "start" && "text-right truncate",
                showMiddleTruncation ? "text-transparent caret-transparent" : "text-inherit",
              )}
              {...props}
            />
            {showMiddleTruncation && (
              <span
                aria-hidden="true"
                className="absolute inset-0 truncate text-inherit pointer-events-none"
              >
                {displayValue}
              </span>
            )}
          </div>

          {/* Action buttons (Clear and Copy) */}
          <div className="flex items-center gap-1.5 pl-2 shrink-0">
            {clearable && Boolean(rawValue) && !disabled && !readOnly && (
              <button
                type="button"
                aria-label="Clear field"
                onClick={handleClear}
                className="p-1 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors cursor-pointer"
              >
                <X size={15} />
              </button>
            )}

            {suffix && (
              <div className="text-gray-400 dark:text-gray-500 select-none">
                {suffix}
              </div>
            )}

            {Boolean(copyConfig) && (
              <button
                type="button"
                aria-label={copied ? "Copied" : "Copy to clipboard"}
                onClick={handleCopy}
                disabled={disabled || !rawValue}
                className={cn(
                  "flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-md transition-all cursor-pointer select-none",
                  copied
                    ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300 border border-green-300 dark:border-green-800"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600",
                  (disabled || !rawValue) &&
                    "opacity-40 cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-800"
                )}
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            )}
          </div>
        </div>

        {error ? (
          <p className="text-sm text-red-500 dark:text-red-400">{error}</p>
        ) : hint ? (
          <p className="text-sm text-gray-500 dark:text-gray-400">{hint}</p>
        ) : null}
      </div>
    );
  }
);

TextField.displayName = "TextField";
