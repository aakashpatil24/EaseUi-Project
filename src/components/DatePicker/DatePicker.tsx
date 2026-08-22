import React, { useState, useRef, useEffect, useCallback, useId } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  X,
} from "lucide-react";
import { createPortal } from "react-dom";

const datePickerVariants = cva(
  "w-full rounded-md focus-within:ring-2 transition-all duration-150 flex items-center justify-between",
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
        sm: "px-3 py-1.5 text-sm",
        md: "px-3.5 py-2 text-base",
        lg: "px-4 py-2.5 text-lg",
      },
      disabled: {
        true: "opacity-60 cursor-not-allowed bg-gray-100 dark:bg-gray-800",
        false: "cursor-pointer",
      },
    },
    defaultVariants: {
      variant: "outlined",
      size: "md",
      disabled: false,
    },
  },
);

export interface DatePickerProps
  extends
    Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue">,
    VariantProps<typeof datePickerVariants> {
  label?: string;
  hint?: string;
  error?: string;
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date | null) => void;
  placeholder?: string;
  minDate?: Date;
  maxDate?: Date;
  format?: (date: Date) => string;
  clearable?: boolean;
  disabled?: boolean;
  autoClose?: boolean;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEK_DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const defaultFormatDate = (date: Date): string => {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${month}/${day}/${year}`;
};

export const DatePicker = React.forwardRef<HTMLDivElement, DatePickerProps>(
  (
    {
      label,
      hint,
      error,
      value: controlledValue,
      defaultValue = null,
      onChange,
      placeholder = "MM/DD/YYYY",
      minDate,
      maxDate,
      format = defaultFormatDate,
      clearable = true,
      disabled = false,
      autoClose = true,
      variant = "outlined",
      size = "md",
      className,
      ...props
    },
    ref,
  ) => {
    const isControlled = controlledValue !== undefined;
    const [internalValue, setInternalValue] = useState<Date | null>(
      defaultValue,
    );
    const selectedDate = isControlled ? controlledValue : internalValue;

    const [isOpen, setIsOpen] = useState(false);
    const [viewMode, setViewMode] = useState<"days" | "years" | "months">(
      "days",
    );

    // Initial calendar view anchor date
    const [viewDate, setViewDate] = useState<Date>(selectedDate || new Date());
    const [focusedDate, setFocusedDate] = useState<Date>(selectedDate || new Date());

    const containerRef = useRef<HTMLDivElement | null>(null);
    const triggerRef = useRef<HTMLDivElement | null>(null);
    const popoverRef = useRef<HTMLDivElement | null>(null);
    const dayButtonRefs = useRef(new Map<string, HTMLButtonElement>());
    const id = useId();
    const dateKey = (date: Date) =>
      `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;

    const focusCalendarDate = (date: Date) => {
      setFocusedDate(date);
      setViewDate(new Date(date.getFullYear(), date.getMonth(), 1));
      requestAnimationFrame(() => dayButtonRefs.current.get(dateKey(date))?.focus());
    };

    const [popoverPos, setPopoverPos] = useState<{
      top: number;
      left: number;
      placement: "bottom" | "top";
    }>({
      top: 0,
      left: 0,
      placement: "bottom",
    });

    const updatePosition = useCallback(() => {
      if (!triggerRef.current) return;
      const rect = triggerRef.current.getBoundingClientRect();
      const popoverWidth = Math.min(320, window.innerWidth - 32);
      const estimatedHeight = 360;

      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      const showOnTop = spaceBelow < estimatedHeight && spaceAbove > spaceBelow;

      let left = rect.left;
      if (left + popoverWidth > window.innerWidth - 16) {
        left = Math.max(16, window.innerWidth - popoverWidth - 16);
      }

      setPopoverPos({
        top: showOnTop
          ? Math.max(16, rect.top - estimatedHeight - 8)
          : rect.bottom + 8,
        left,
        placement: showOnTop ? "top" : "bottom",
      });
    }, []);

    // Sync viewDate when selectedDate changes externally
    useEffect(() => {
      if (selectedDate) {
        setViewDate(new Date(selectedDate));
      }
    }, [selectedDate]);

    // Handle positioning, scroll/resize, and outside click
    useEffect(() => {
      if (!isOpen) return;

      updatePosition();
      const initialFocusDate = selectedDate || new Date();
      setFocusedDate(initialFocusDate);
      requestAnimationFrame(() =>
        dayButtonRefs.current.get(dateKey(initialFocusDate))?.focus(),
      );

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
          popoverRef.current &&
          !popoverRef.current.contains(target)
        ) {
          setIsOpen(false);
          setViewMode("days");
        }
      };

      document.addEventListener("mousedown", handleClickOutside);

      return () => {
        window.removeEventListener("scroll", handleScrollOrResize, true);
        window.removeEventListener("resize", handleScrollOrResize);
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [isOpen, selectedDate, updatePosition]);

    const handleDateSelect = (date: Date) => {
      if (!isControlled) {
        setInternalValue(date);
      }
      onChange?.(date);
      if (autoClose) {
        setIsOpen(false);
        requestAnimationFrame(() => triggerRef.current?.focus());
      }
    };

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!isControlled) {
        setInternalValue(null);
      }
      onChange?.(null);
    };

    const handlePrevMonth = (e: React.MouseEvent) => {
      e.stopPropagation();
      setViewDate(
        (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1),
      );
    };

    const handleNextMonth = (e: React.MouseEvent) => {
      e.stopPropagation();
      setViewDate(
        (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1),
      );
    };

    const isDateDisabled = useCallback(
      (date: Date) => {
        if (minDate) {
          const minimum = new Date(minDate);
          minimum.setHours(0, 0, 0, 0);
          if (date < minimum) return true;
        }
        if (maxDate) {
          const maximum = new Date(maxDate);
          maximum.setHours(23, 59, 59, 999);
          if (date > maximum) return true;
        }
        return false;
      },
      [minDate, maxDate],
    );

    const isSameDay = (d1: Date | null, d2: Date | null) => {
      if (!d1 || !d2) return false;
      return (
        d1.getFullYear() === d2.getFullYear() &&
        d1.getMonth() === d2.getMonth() &&
        d1.getDate() === d2.getDate()
      );
    };

    const handleDayKeyDown = (
      event: React.KeyboardEvent<HTMLButtonElement>,
      date: Date,
    ) => {
      let nextDate: Date | null = null;
      if (event.key === "ArrowRight") nextDate = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
      else if (event.key === "ArrowLeft") nextDate = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1);
      else if (event.key === "ArrowDown") nextDate = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 7);
      else if (event.key === "ArrowUp") nextDate = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 7);
      else if (event.key === "PageDown") nextDate = new Date(date.getFullYear(), date.getMonth() + 1, date.getDate());
      else if (event.key === "PageUp") nextDate = new Date(date.getFullYear(), date.getMonth() - 1, date.getDate());
      else if (event.key === "Home") nextDate = new Date(date.getFullYear(), date.getMonth(), 1);
      else if (event.key === "End") nextDate = new Date(date.getFullYear(), date.getMonth() + 1, 0);
      else if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (nextDate && !isDateDisabled(nextDate)) {
        event.preventDefault();
        focusCalendarDate(nextDate);
      }
    };

    // Calendar matrix generator
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();

    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInCurrentMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const days: { date: Date; currentMonth: boolean }[] = [];

    // Previous month padding
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      days.push({
        date: new Date(year, month - 1, daysInPrevMonth - i),
        currentMonth: false,
      });
    }

    // Current month days
    for (let i = 1; i <= daysInCurrentMonth; i++) {
      days.push({
        date: new Date(year, month, i),
        currentMonth: true,
      });
    }

    // Next month padding (finish row of 7)
    const remainingDays = (7 - (days.length % 7)) % 7;
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        date: new Date(year, month + 1, i),
        currentMonth: false,
      });
    }

    const today = new Date();

    // Year range for MUI-like year picker
    const startYear = year - 10;
    const years = Array.from({ length: 24 }, (_, i) => startYear + i);

    return (
      <div
        ref={containerRef}
        className={cn("relative flex flex-col gap-1 w-full", className)}
        {...props}
      >
        {label && (
          <label
            htmlFor={id}
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {label}
          </label>
        )}

        {/* Input Trigger Button */}
        <div
          id={id}
          ref={(node) => {
            triggerRef.current = node;
            if (typeof ref === "function") ref(node);
            else if (ref)
              (ref as React.MutableRefObject<HTMLDivElement | null>).current =
                node;
          }}
          tabIndex={disabled ? -1 : 0}
          role="button"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          onClick={() => !disabled && setIsOpen((prev) => !prev)}
          onKeyDown={(e) => {
            if (!disabled && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              setIsOpen((prev) => !prev);
            } else if (!disabled && e.key === "ArrowDown") {
              e.preventDefault();
              setIsOpen(true);
            }
          }}
          className={cn(
            datePickerVariants({ variant, size, disabled }),
            error &&
              "border-red-400 dark:border-red-500 focus-within:ring-red-200 dark:focus-within:ring-red-900",
          )}
        >
          <span
            className={cn(
              "select-none",
              !selectedDate && "text-gray-400 dark:text-gray-500 font-normal",
            )}
          >
            {selectedDate ? format(selectedDate) : placeholder}
          </span>

          <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
            {clearable && selectedDate && !disabled && (
              <button
                type="button"
                aria-label="Clear date"
                onClick={handleClear}
                className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors cursor-pointer"
              >
                <X size={15} />
              </button>
            )}
            <CalendarIcon size={18} className="shrink-0" />
          </div>
        </div>

        {/* Calendar Popover (Rendered in Portal to avoid overflow clipping) */}
        {isOpen &&
          typeof document !== "undefined" &&
          createPortal(
            <div
              ref={popoverRef}
              role="dialog"
              aria-label="Calendar"
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  event.preventDefault();
                  setIsOpen(false);
                  triggerRef.current?.focus();
                }
              }}
              style={{
                position: "fixed",
                top: popoverPos.top,
                left: popoverPos.left,
                zIndex: 9999,
              }}
              className={cn(
                "w-[calc(100vw-2rem)] max-w-80 p-4 rounded-xl shadow-2xl border",
                "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 animate-fadeIn",
              )}
            >
              {/* Header: Month/Year navigation & selector switch */}
              <div className="flex items-center justify-between mb-3">
                <button
                  type="button"
                  onClick={() =>
                    setViewMode((prev) => (prev === "days" ? "months" : "days"))
                  }
                  className="flex items-center gap-1 text-sm font-semibold px-2 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition cursor-pointer"
                >
                  <span>{MONTH_NAMES[month]}</span>
                  <span>{year}</span>
                  <ChevronDown
                    size={16}
                    className={cn(
                      "transition-transform",
                      viewMode !== "days" && "rotate-180",
                    )}
                  />
                </button>

                {viewMode === "days" && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      aria-label="Previous month"
                      className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition cursor-pointer"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      aria-label="Next month"
                      className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition cursor-pointer"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                )}
              </div>

              {/* View 1: Days Grid */}
              {viewMode === "days" && (
                <>
                  <div className="grid grid-cols-7 gap-1 text-center mb-1">
                    {WEEK_DAYS.map((wd) => (
                      <span
                        key={wd}
                        className="text-xs font-medium text-gray-400 dark:text-gray-500 py-1"
                      >
                        {wd}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1">
                    {days.map(({ date, currentMonth }) => {
                      const isSelected = isSameDay(selectedDate, date);
                      const isToday = isSameDay(today, date);
                      const isDisabled = isDateDisabled(date);

                      return (
                        <button
                          key={dateKey(date)}
                          ref={(node) => {
                            const key = dateKey(date);
                            if (node) dayButtonRefs.current.set(key, node);
                            else dayButtonRefs.current.delete(key);
                          }}
                          type="button"
                          disabled={isDisabled}
                          onClick={() => handleDateSelect(date)}
                          onKeyDown={(event) => handleDayKeyDown(event, date)}
                          tabIndex={isSameDay(focusedDate, date) ? 0 : -1}
                          aria-label={date.toLocaleDateString(undefined, {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                          aria-current={isToday ? "date" : undefined}
                          aria-pressed={isSelected}
                          className={cn(
                            "h-8 w-8 sm:h-9 sm:w-9 mx-auto flex items-center justify-center rounded-full text-sm font-medium transition-all duration-150 cursor-pointer",
                            !currentMonth &&
                              "text-gray-300 dark:text-gray-600 opacity-60",
                            currentMonth &&
                              !isSelected &&
                              "text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-gray-700",
                            isToday &&
                              !isSelected &&
                              "border border-indigo-600 dark:border-indigo-400 font-bold",
                            isSelected &&
                              "bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-500/30 hover:bg-indigo-700",
                            isDisabled &&
                              "opacity-30 cursor-not-allowed hover:bg-transparent",
                          )}
                        >
                          {date.getDate()}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {/* View 2: Month / Year Jump */}
              {viewMode === "months" && (
                <div className="space-y-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 px-1">
                    Select Month
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {MONTH_NAMES.map((mName, mIndex) => (
                      <button
                        key={mName}
                        type="button"
                        onClick={() => {
                          setViewDate(new Date(year, mIndex, 1));
                          setViewMode("years");
                        }}
                        className={cn(
                          "py-1.5 px-2 rounded-lg text-xs font-medium transition cursor-pointer",
                          mIndex === month
                            ? "bg-indigo-600 text-white"
                            : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200",
                        )}
                      >
                        {mName.slice(0, 3)}
                      </button>
                    ))}
                  </div>

                  <div className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 px-1 pt-2">
                    Select Year
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 max-h-32 overflow-y-auto pr-1">
                    {years.map((y) => (
                      <button
                        key={y}
                        type="button"
                        onClick={() => {
                          setViewDate(new Date(y, month, 1));
                          setViewMode("days");
                        }}
                        className={cn(
                          "py-1 rounded-md text-xs font-medium transition cursor-pointer",
                          y === year
                            ? "bg-indigo-600 text-white"
                            : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200",
                        )}
                      >
                        {y}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Footer Action Bar */}
              <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-3 mt-3">
                <button
                  type="button"
                  onClick={() => handleDateSelect(new Date())}
                  className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    setViewMode("days");
                  }}
                  className="text-xs font-medium px-2.5 py-1 rounded bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 cursor-pointer"
                >
                  Close
                </button>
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
  },
);

DatePicker.displayName = "DatePicker";
