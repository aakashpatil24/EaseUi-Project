import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import React, { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/libs/utils";

const modalVariants = cva(
  "relative rounded-xl max-h-[calc(100vh-2rem)] overflow-y-auto transition-all duration-300",
  {
    variants: {
      variant: {
        light:
          "bg-white text-gray-900 shadow-2xl border border-gray-200 hover:shadow-xl",
        dark: "bg-slate-900 text-white shadow-lg border border-slate-700 hover:shadow-xl",
        outline:
          "bg-white/5 border border-white/20 text-gray-100 backdrop-blur-md",
      },
      size: {
        sm: "w-[90%] max-w-sm p-4",
        md: "w-[90%] max-w-md p-6",
        lg: "w-[90%] max-w-lg p-8",
      },
    },
    defaultVariants: {
      variant: "light",
      size: "md",
    },
  },
);

interface ModalProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof modalVariants> {
  asChild?: boolean;
  isOpen?: boolean;
  title?: string;
  description?: string;
  onClose?: () => void;
  onDone?: () => void;
  doneText?: string;
  closeText?: string;
  children?: React.ReactNode;
}

const Modal = React.forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      asChild = false,
      title,
      description,
      children,
      className,
      isOpen = false,
      onClose,
      onDone,
      doneText = "Done",
      closeText = "Close",
      variant,
      size,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const dialogRef = useRef<HTMLDivElement | null>(null);
    const titleId = useId();
    const descriptionId = useId();

    useEffect(() => {
      if (!isOpen) return;
      const previouslyFocused = document.activeElement as HTMLElement | null;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      dialogRef.current?.focus();

      return () => {
        document.body.style.overflow = previousOverflow;
        previouslyFocused?.focus();
      };
    }, [isOpen]);

    if (!isOpen || typeof document === "undefined") return null;
    const Comp = asChild ? Slot : "div";

    const modal = (
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300"
          onClick={onClose}
          aria-hidden="true"
        />

        <Comp
          ref={(node) => {
            dialogRef.current = node as HTMLDivElement;
            if (typeof ref === "function") ref(node as HTMLDivElement);
            else if (ref) ref.current = node as HTMLDivElement;
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? titleId : undefined}
          aria-describedby={description ? descriptionId : undefined}
          tabIndex={-1}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            if (event.defaultPrevented) return;
            if (event.key === "Escape") {
              event.preventDefault();
              onClose?.();
              return;
            }
            if (event.key !== "Tab" || !dialogRef.current) return;
            const focusable = Array.from(
              dialogRef.current.querySelectorAll<HTMLElement>(
                'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
              ),
            );
            if (focusable.length === 0) {
              event.preventDefault();
              dialogRef.current.focus();
              return;
            }
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault();
              last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault();
              first.focus();
            }
          }}
          className={cn(
            modalVariants({ variant, size }),
            "z-10 transform scale-100 animate-fadeIn",
            className,
          )}
          {...props}
        >
          <div>
            {title && (
              <h3 id={titleId} className="text-xl font-semibold mb-2 text-inherit">
                {title}
              </h3>
            )}

            {description && (
              <p id={descriptionId} className="mb-4 text-inherit opacity-80">{description}</p>
            )}

            <div className="mb-4">{children}</div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={onClose}
                className={cn(
                  "px-4 py-2 rounded-md font-medium transition cursor-pointer",
                  variant === "dark" || variant === "outline"
                    ? "border border-slate-600 hover:bg-slate-700 text-white"
                    : "border border-gray-300 hover:bg-gray-100 text-gray-700",
                )}
              >
                {closeText}
              </button>

              <button
                type="button"
                onClick={onDone}
                className={cn(
                  "px-4 py-2 rounded-md text-white font-medium transition",
                  variant === "dark"
                    ? "bg-indigo-500 hover:bg-indigo-600"
                    : "bg-indigo-600 hover:bg-indigo-700",
                )}
              >
                {doneText}
              </button>
            </div>
          </div>
        </Comp>
      </div>
    );

    return createPortal(modal, document.body);
  },
);

Modal.displayName = "Modal";
export { Modal, modalVariants };
