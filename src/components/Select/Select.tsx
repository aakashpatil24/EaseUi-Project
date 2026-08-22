import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  useId,
  useMemo,
} from "react";
import { createPortal } from "react-dom";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import { ChevronDown, Check, X, Search } from "lucide-react";

const selectVariants = cva(
  "w-full rounded-md focus-within:ring-2 transition-all duration-150 flex items-center justify-between cursor-pointer select-none",
  {
    variants: {
      variant: {
        outlined:
          "border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus-within:border-indigo-600 focus-within:ring-indigo-200 dark:focus-within:ring-indigo-900 shadow-xs",
        filled:
          "bg-gray-100 dark:bg-gray-700/80 border-b-2 border-gray-400 dark:border-gray-500 rounded-b-none focus-within:border-indigo-600 text-gray-900 dark:text-gray-100 focus-within:ring-0",
        standard:
          "bg-transparent border-b border-gray-300 dark:border-gray-600 rounded-none px-0 focus-within:border-indigo-600 text-gray-900 dark:text-gray-100 focus-within:ring-0",
      },
      size: {
        sm: "min-h-[32px] px-2.5 py-1 text-sm",
        md: "min-h-[40px] px-3.5 py-1.5 text-base",
        lg: "min-h-[48px] px-4 py-2 text-lg",
      },
      disabled: {
        true: "opacity-60 cursor-not-allowed bg-gray-100 dark:bg-gray-800 pointer-events-none",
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

export interface SelectOption {
  label: string;
  value: string | number;
  disabled?: boolean;
  icon?: React.ReactNode;
  group?: string;
}

export type RawOption = SelectOption | string | number;
export type SelectValue = string | number | (string | number)[];
export type SelectChangeHandler =
  | ((value: string | number) => void)
  | ((value: (string | number)[]) => void);

export interface SelectProps
  extends
    Omit<
      React.HTMLAttributes<HTMLDivElement>,
      "onChange" | "defaultValue" | "prefix"
    >,
    VariantProps<typeof selectVariants> {
  label?: string;
  hint?: string;
  error?: string;
  options: RawOption[];
  /** Controlled value (string/number or array of string/number if multiple) */
  value?: string | number | (string | number)[];
  /** Uncontrolled default value */
  defaultValue?: string | number | (string | number)[];
  /** Callback fired when selection changes */
  onChange?: SelectChangeHandler;
  placeholder?: string;
  /** Enables multi-selection mode */
  multiple?: boolean;
  /** In multiselect mode, displays selections as removable chips */
  chips?: boolean;
  /** Enables an inline search filter inside the dropdown menu */
  searchable?: boolean;
  /** Shows a clear button to remove all selections */
  clearable?: boolean;
  /** Leading icon or adornment */
  prefix?: React.ReactNode;
  disabled?: boolean;
  /** Maximum number of chips to display before summarizing e.g. "+2 more" */
  maxChips?: number;
}

function normalizeOption(opt: RawOption): SelectOption {
  if (typeof opt === "object" && opt !== null) {
    return opt;
  }
  return { label: String(opt), value: opt };
}

export const Select = React.forwardRef<HTMLDivElement, SelectProps>(
  (
    {
      label,
      hint,
      error,
      options = [],
      value: controlledValue,
      defaultValue,
      onChange,
      placeholder = "Select an option",
      multiple = false,
      chips = false,
      searchable = false,
      clearable = false,
      prefix,
      variant = "outlined",
      size = "md",
      disabled = false,
      maxChips,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const isControlled = controlledValue !== undefined;
    const initialVal = isControlled
      ? controlledValue
      : defaultValue !== undefined
      ? defaultValue
      : multiple
      ? []
      : "";

    const [internalValue, setInternalValue] = useState<
      string | number | (string | number)[]
    >(initialVal);

    const currentValue = isControlled ? controlledValue : internalValue;
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [focusedIndex, setFocusedIndex] = useState<number>(-1);

    const containerRef = useRef<HTMLDivElement | null>(null);
    const triggerRef = useRef<HTMLDivElement | null>(null);
    const menuRef = useRef<HTMLDivElement | null>(null);
    const searchInputRef = useRef<HTMLInputElement | null>(null);
    const generatedId = useId();
    const inputId = id || generatedId;
    const menuId = `${inputId}-listbox`;
    const optionId = (index: number) => `${inputId}-option-${index}`;

    const normalizedOptions = useMemo(
      () => options.map(normalizeOption),
      [options],
    );

    const filteredOptions = useMemo(
      () =>
        normalizedOptions.filter((opt) =>
          opt.label.toLowerCase().includes(searchQuery.toLowerCase()),
        ),
      [normalizedOptions, searchQuery],
    );

    const [menuPos, setMenuPos] = useState<{
      top: number;
      left: number;
      width: number;
      placement: "bottom" | "top";
    }>({
      top: 0,
      left: 0,
      width: 200,
      placement: "bottom",
    });

    const updatePosition = useCallback(() => {
      if (!triggerRef.current) return;
      const rect = triggerRef.current.getBoundingClientRect();
      const estimatedMenuHeight = Math.min(
        320,
        filteredOptions.length * 40 + (searchable ? 50 : 20)
      );

      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      const showOnTop =
        spaceBelow < estimatedMenuHeight && spaceAbove > spaceBelow;
      const width = Math.min(rect.width, window.innerWidth - 16);
      const left = Math.min(
        Math.max(8, rect.left),
        Math.max(8, window.innerWidth - width - 8),
      );

      setMenuPos({
        top: showOnTop
          ? Math.max(8, rect.top - estimatedMenuHeight - 6)
          : rect.bottom + 6,
        left,
        width,
        placement: showOnTop ? "top" : "bottom",
      });
    }, [filteredOptions.length, searchable]);

    // Handle scroll/resize and outside click
    useEffect(() => {
      if (!isOpen) return;

      updatePosition();
      setFocusedIndex(filteredOptions.findIndex((option) => !option.disabled));
      let focusTimer: ReturnType<typeof setTimeout> | undefined;
      if (searchable) {
        focusTimer = setTimeout(() => searchInputRef.current?.focus(), 50);
      }

      const handleScrollOrResize = () => {
        updatePosition();
      };

      window.addEventListener("scroll", handleScrollOrResize, true);
      window.addEventListener("resize", handleScrollOrResize);

      const handleClickOutside = (event: MouseEvent) => {
        const target = event.target as Node;
        if (
          triggerRef.current &&
          !triggerRef.current.contains(target) &&
          menuRef.current &&
          !menuRef.current.contains(target)
        ) {
          setIsOpen(false);
          setSearchQuery("");
        }
      };

      document.addEventListener("mousedown", handleClickOutside);

      return () => {
        if (focusTimer) clearTimeout(focusTimer);
        window.removeEventListener("scroll", handleScrollOrResize, true);
        window.removeEventListener("resize", handleScrollOrResize);
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [isOpen, updatePosition, searchable, filteredOptions]);

    const emitChange = (next: SelectValue) => {
      (onChange as ((value: SelectValue) => void) | undefined)?.(next);
    };

    const isSelected = (val: string | number) => {
      if (multiple) {
        const arr = Array.isArray(currentValue) ? currentValue : [];
        return arr.includes(val);
      }
      return currentValue === val;
    };

    const handleSelectOption = (opt: SelectOption) => {
      if (opt.disabled) return;

      if (multiple) {
        const arr = Array.isArray(currentValue) ? [...currentValue] : [];
        const index = arr.indexOf(opt.value);
        let nextVal: (string | number)[];
        if (index > -1) {
          nextVal = arr.filter((v) => v !== opt.value);
        } else {
          nextVal = [...arr, opt.value];
        }

        if (!isControlled) {
          setInternalValue(nextVal);
        }
        emitChange(nextVal);
      } else {
        if (!isControlled) {
          setInternalValue(opt.value);
        }
        emitChange(opt.value);
        setIsOpen(false);
        setSearchQuery("");
      }
    };

    const handleRemoveChip = (e: React.MouseEvent, val: string | number) => {
      e.stopPropagation();
      if (!multiple) return;
      const arr = Array.isArray(currentValue) ? [...currentValue] : [];
      const nextVal = arr.filter((v) => v !== val);
      if (!isControlled) {
        setInternalValue(nextVal);
      }
      emitChange(nextVal);
    };

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation();
      const emptyVal = multiple ? [] : "";
      if (!isControlled) {
        setInternalValue(emptyVal);
      }
      emitChange(emptyVal);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (disabled) return;

      if (!isOpen && (e.key === "Enter" || e.key === " " || e.key === "ArrowDown")) {
        e.preventDefault();
        setIsOpen(true);
        return;
      }

      if (isOpen) {
        if (e.key === "Escape") {
          e.preventDefault();
          setIsOpen(false);
          setSearchQuery("");
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          setFocusedIndex((prev) => {
            for (let offset = 1; offset <= filteredOptions.length; offset++) {
              const candidate =
                (prev + offset + filteredOptions.length) %
                filteredOptions.length;
              if (!filteredOptions[candidate]?.disabled) return candidate;
            }
            return -1;
          });
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setFocusedIndex((prev) => {
            const start = prev < 0 ? 0 : prev;
            for (let offset = 1; offset <= filteredOptions.length; offset++) {
              const candidate =
                (start - offset + filteredOptions.length) %
                filteredOptions.length;
              if (!filteredOptions[candidate]?.disabled) return candidate;
            }
            return -1;
          });
        } else if (e.key === "Enter" && focusedIndex >= 0) {
          e.preventDefault();
          const targetOpt = filteredOptions[focusedIndex];
          if (targetOpt && !targetOpt.disabled) {
            handleSelectOption(targetOpt);
          }
        }
      }
    };

    // Render trigger value text / chips
    const renderValueDisplay = () => {
      if (multiple) {
        const selectedArr = Array.isArray(currentValue) ? currentValue : [];
        if (selectedArr.length === 0) {
          return (
            <span className="text-gray-400 dark:text-gray-500 font-normal">
              {placeholder}
            </span>
          );
        }

        const selectedOptions = selectedArr
          .map((v) => normalizedOptions.find((o) => o.value === v))
          .filter(Boolean) as SelectOption[];

        if (chips) {
          const visibleChips = maxChips
            ? selectedOptions.slice(0, maxChips)
            : selectedOptions;
          const remainingCount = maxChips
            ? selectedOptions.length - maxChips
            : 0;

          return (
            <div className="flex flex-wrap gap-1.5 items-center my-0.5">
              {visibleChips.map((opt) => (
                <span
                  key={String(opt.value)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60"
                >
                  {opt.icon && <span className="shrink-0">{opt.icon}</span>}
                  <span>{opt.label}</span>
                  {!disabled && (
                    <button
                      type="button"
                      onClick={(e) => handleRemoveChip(e, opt.value)}
                      className="hover:text-indigo-900 dark:hover:text-indigo-100 p-0.5 rounded-full cursor-pointer"
                      aria-label={`Remove ${opt.label}`}
                    >
                      <X size={12} />
                    </button>
                  )}
                </span>
              ))}
              {remainingCount > 0 && (
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400 px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800">
                  +{remainingCount} more
                </span>
              )}
            </div>
          );
        }

        return (
          <span className="truncate">
            {selectedOptions.map((o) => o.label).join(", ")}
          </span>
        );
      }

      // Single select
      const foundOption = normalizedOptions.find(
        (o) => o.value === currentValue
      );

      if (!foundOption) {
        return (
          <span className="text-gray-400 dark:text-gray-500 font-normal">
            {placeholder}
          </span>
        );
      }

      return (
        <div className="flex items-center gap-2 truncate">
          {foundOption.icon && (
            <span className="shrink-0">{foundOption.icon}</span>
          )}
          <span className="truncate">{foundOption.label}</span>
        </div>
      );
    };

    const hasSelection = multiple
      ? Array.isArray(currentValue) && currentValue.length > 0
      : currentValue !== "" && currentValue !== undefined && currentValue !== null;

    return (
      <div
        ref={containerRef}
        className={cn("relative flex flex-col gap-1 w-full", className)}
        {...props}
      >
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {label}
          </label>
        )}

        {/* Trigger Button */}
        <div
          id={inputId}
          ref={(node) => {
            triggerRef.current = node;
            if (typeof ref === "function") ref(node);
            else if (ref)
              (ref as React.MutableRefObject<HTMLDivElement | null>).current =
                node;
          }}
          tabIndex={disabled ? -1 : 0}
          role="combobox"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-controls={menuId}
          aria-activedescendant={
            isOpen && focusedIndex >= 0 ? optionId(focusedIndex) : undefined
          }
          onClick={() => !disabled && setIsOpen((prev) => !prev)}
          onKeyDown={handleKeyDown}
          className={cn(
            selectVariants({ variant, size, disabled }),
            error &&
              "border-red-400 dark:border-red-500 focus-within:ring-red-200 dark:focus-within:ring-red-900",
          )}
        >
          <div className="flex items-center gap-2 flex-1 min-w-0 pr-2">
            {prefix && (
              <div className="text-gray-400 dark:text-gray-500 shrink-0 select-none">
                {prefix}
              </div>
            )}
            <div className="min-w-0 flex-1">{renderValueDisplay()}</div>
          </div>

          <div className="flex items-center gap-1 text-gray-400 dark:text-gray-500 shrink-0">
            {clearable && hasSelection && !disabled && (
              <button
                type="button"
                aria-label="Clear selection"
                onClick={handleClear}
                className="p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 hover:text-gray-600 dark:hover:text-gray-200 transition-colors cursor-pointer"
              >
                <X size={15} />
              </button>
            )}
            <ChevronDown
              size={18}
              className={cn(
                "transition-transform duration-200",
                isOpen && "rotate-180",
              )}
            />
          </div>
        </div>

        {/* Portal Dropdown Menu */}
        {isOpen &&
          typeof document !== "undefined" &&
          createPortal(
            <div
              ref={menuRef}
              id={menuId}
              role="listbox"
              aria-multiselectable={multiple}
              onKeyDown={handleKeyDown}
              style={{
                position: "fixed",
                top: menuPos.top,
                left: menuPos.left,
                width: menuPos.width,
                zIndex: 9999,
                maxHeight: 320,
              }}
              className={cn(
                "flex flex-col rounded-xl shadow-2xl border overflow-hidden",
                "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 animate-fadeIn",
              )}
            >
              {/* Optional Search Filter */}
              {searchable && (
                <div className="p-2 border-b border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-gray-50 dark:bg-gray-700/60 border border-gray-200 dark:border-gray-600">
                    <Search
                      size={15}
                      className="text-gray-400 dark:text-gray-500 shrink-0"
                    />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search options..."
                      className="w-full bg-transparent text-sm focus:outline-none placeholder:text-gray-400 dark:placeholder:text-gray-500"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
                      >
                        <X size={13} />
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Options List */}
              <div className="overflow-y-auto p-1 max-h-60">
                {filteredOptions.length === 0 ? (
                  <div className="px-3 py-4 text-center text-sm text-gray-400 dark:text-gray-500">
                    No options found
                  </div>
                ) : (
                  filteredOptions.map((opt, idx) => {
                    const selected = isSelected(opt.value);
                    const isFocused = focusedIndex === idx;

                    return (
                      <div
                        key={String(opt.value)}
                        id={optionId(idx)}
                        role="option"
                        aria-selected={selected}
                        aria-disabled={opt.disabled}
                        onClick={() => handleSelectOption(opt)}
                        className={cn(
                          "flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition cursor-pointer select-none",
                          opt.disabled &&
                            "opacity-40 cursor-not-allowed pointer-events-none",
                          selected
                            ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 font-semibold"
                            : isFocused
                              ? "bg-gray-100 dark:bg-gray-700/80 text-gray-900 dark:text-gray-100"
                              : "hover:bg-gray-100 dark:hover:bg-gray-700/60 text-gray-800 dark:text-gray-200",
                        )}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {multiple && (
                            <div
                              className={cn(
                                "w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors",
                                selected
                                  ? "bg-indigo-600 border-indigo-600 text-white"
                                  : "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700",
                              )}
                            >
                              {selected && <Check size={12} strokeWidth={3} />}
                            </div>
                          )}

                          {opt.icon && (
                            <span className="shrink-0 text-gray-500 dark:text-gray-400">
                              {opt.icon}
                            </span>
                          )}

                          <span className="truncate">{opt.label}</span>
                        </div>

                        {!multiple && selected && (
                          <Check
                            size={16}
                            className="text-indigo-600 dark:text-indigo-400 shrink-0 ml-2"
                          />
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>,
            document.body,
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

Select.displayName = "Select";
