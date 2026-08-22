// Navbar.tsx
import { Slot } from "@radix-ui/react-slot";
import React, { forwardRef, useEffect, useRef, useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import { entranceAnimations } from "@/libs/animations/entranceAnimation";
import { hoverAnimations } from "@/libs/animations/hoverAnimation";
import gsap from "gsap";
import { Menu, X } from "lucide-react";

const navbarVariants = cva(
  `w-full flex items-center justify-between px-6 transition-all`,
  {
    variants: {
      variant: {
        light: "bg-white text-gray-800 shadow",
        dark: "bg-slate-900 text-white shadow-md",
        primary: "bg-indigo-600 text-white shadow",
        glass: "backdrop-blur-md bg-white/10 text-white border border-white/20",
        gradient:
          "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow",
        outline: "bg-white text-gray-800 border-2 border-indigo-600",
        transparent: "bg-transparent text-gray-800 dark:text-gray-100",
      },
      size: {
        sm: "h-12",
        default: "h-16",
        lg: "h-20",
        xl: "h-24",
      },
      bordered: {
        true: "border-b border-gray-200 dark:border-gray-700",
        false: "",
      },
    },
    defaultVariants: {
      variant: "light",
      size: "default",
      bordered: false,
    },
  },
);

export interface NavLinkItem {
  label: string;
  href?: string;
  onClick?: () => void;
  active?: boolean;
}

interface NavbarProps
  extends
    Omit<React.HTMLAttributes<HTMLElement>, "children">,
    VariantProps<typeof navbarVariants> {
  asChild?: boolean;
  /** Content rendered on the left side of the navbar (defaults to "Logo" text) */
  logo?: React.ReactNode;
  /** Navigation links rendered in the center/right of the navbar */
  links?: NavLinkItem[];
  /** Extra content (buttons, avatars, etc.) rendered on the right side */
  actions?: React.ReactNode;
  /** Sticks the navbar to the top of the viewport */
  sticky?: boolean;
  /** Enables the responsive hamburger menu on small screens */
  mobileMenu?: boolean;
  /** Fully custom content, overrides the default logo/links/actions layout */
  children?: React.ReactNode;
  animation?: keyof typeof entranceAnimations;
  hoverAnimation?: keyof typeof hoverAnimations;
}

const Navbar = forwardRef<HTMLElement, NavbarProps>(
  (
    {
      className,
      variant,
      size,
      bordered,
      asChild = false,
      logo = "Logo",
      links = [
        { label: "Home", href: "#" },
        { label: "About", href: "#" },
        { label: "Customer", href: "#" },
      ],
      actions,
      sticky = false,
      mobileMenu = true,
      children,
      animation = "fadeIn",
      hoverAnimation = "none",
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "nav";
    const navbarRef = useRef<HTMLElement | null>(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
      if (!navbarRef.current || animation === "none") return;
      entranceAnimations[animation]?.(navbarRef.current);
    }, [animation]);

    const handleMouseEnter = () => {
      if (!navbarRef.current) return;
      hoverAnimations[hoverAnimation]?.(navbarRef.current);
    };

    const handleMouseLeave = () => {
      gsap.to(navbarRef.current, {
        scale: 1,
        rotation: 0,
        y: 0,
        duration: 0.1,
      });
    };

    const linkClasses = (active?: boolean) =>
      cn(
        "text-sm font-medium transition-colors hover:opacity-70",
        active && "font-semibold underline underline-offset-4",
      );

    return (
      <Comp
        ref={(node) => {
          navbarRef.current = node as HTMLElement;
          if (typeof ref === "function") ref(node as HTMLElement);
          else if (ref)
            (ref as React.MutableRefObject<HTMLElement | null>).current = node;
        }}
        className={cn(
          navbarVariants({ variant, size, bordered }),
          sticky && "sticky top-0 z-50",
          "relative py-4",
          className,
        )}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {children ?? (
          <>
            <div className="font-bold text-lg shrink-0">{logo}</div>

            <div className="hidden md:flex items-center gap-6">
              {links.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  onClick={link.onClick}
                  className={linkClasses(link.active)}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">{actions}</div>

            {mobileMenu && (links.length > 0 || actions) && (
              <button
                type="button"
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
                className="md:hidden inline-flex items-center justify-center p-2 rounded-md hover:opacity-70"
                onClick={() => setIsMenuOpen((prev) => !prev)}
              >
                {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            )}

            {mobileMenu && isMenuOpen && (
              <div
                className={cn(
                  navbarVariants({ variant, bordered }),
                  variant === "glass" || variant === "transparent"
                    ? "bg-white text-gray-800 dark:bg-gray-900 dark:text-gray-100"
                    : "",
                  "absolute top-full left-0 flex-col items-start gap-4 h-auto! py-4 md:hidden shadow-lg",
                )}
              >
                {links.map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    onClick={() => {
                      link.onClick?.();
                      setIsMenuOpen(false);
                    }}
                    className={linkClasses(link.active)}
                  >
                    {link.label}
                  </a>
                ))}
                {actions && (
                  <div className="flex items-center gap-3 pt-2">{actions}</div>
                )}
              </div>
            )}
          </>
        )}
      </Comp>
    );
  },
);

Navbar.displayName = "Navbar";

export { Navbar, navbarVariants };
