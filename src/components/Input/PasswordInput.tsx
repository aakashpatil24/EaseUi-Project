import React, { useState } from "react";
import { Input, type InputProps } from "./Input";
import { cn } from "@/libs/utils";
import { Eye, EyeOff } from "lucide-react"; // or any icon lib

type Props = Omit<InputProps, "type">;

export const PasswordInput = React.forwardRef<HTMLInputElement, Props>(
  ({ label, hint, error, className, ...props }, ref) => {
    const [show, setShow] = useState(false);
    return (
      <div className="flex flex-col gap-1 w-full">
        {label && (
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
          </label>
        )}

        {/* The toggle button is positioned relative to this wrapper, which
            contains only the <input> itself, so it stays vertically
            centered regardless of whether a label/hint/error is rendered. */}
        <div className="relative w-full">
          <Input
            {...props}
            ref={ref}
            type={show ? "text" : "password"}
            className={cn("pr-10", className)}
          />
          <button
            type="button"
            aria-label={show ? "Hide password" : "Show password"}
            onClick={() => setShow((s) => !s)}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded text-gray-500 dark:text-gray-400"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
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
PasswordInput.displayName = "PasswordInput";
