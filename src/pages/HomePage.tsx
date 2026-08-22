import {
  ArrowRight,
  Blocks,
  Check,
  Code2,
  Copy,
  Gauge,
  Layers3,
  MoonStar,
  MousePointerClick,
  Palette,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

const componentGroups = [
  {
    name: "Inputs",
    description: "Inputs, text fields, selects, dates, toggles, and sliders.",
    href: "/components/input",
    icon: MousePointerClick,
    count: "7 components",
  },
  {
    name: "Display",
    description: "Cards, carousels, tooltips, and polished content surfaces.",
    href: "/components/card",
    icon: Layers3,
    count: "3 components",
  },
  {
    name: "Navigation",
    description: "Responsive navigation patterns ready for real products.",
    href: "/components/navbar",
    icon: Blocks,
    count: "Navbar",
  },
  {
    name: "Foundations",
    description: "Flexible layout primitives and consistent design tokens.",
    href: "/components/layout",
    icon: Gauge,
    count: "6 primitives",
  },
];

const features = [
  {
    title: "Accessible by default",
    description:
      "Keyboard navigation, semantic markup, focus management, and ARIA behavior are built into interactive components.",
    icon: ShieldCheck,
  },
  {
    title: "Fully typed",
    description:
      "A TypeScript-first API with exported props and value types makes components easy to discover and safe to compose.",
    icon: Code2,
  },
  {
    title: "Theme ready",
    description:
      "Every surface is designed for light and dark themes, with focused variants that remain visually predictable.",
    icon: MoonStar,
  },
  {
    title: "Easy to customize",
    description:
      "Variants, sizes, class names, controlled state, and composable primitives give you control without boilerplate.",
    icon: Palette,
  },
];

const installCommand = "npm install ease-ui";

const HomePage = () => {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    },
    [],
  );

  const copyInstallCommand = async () => {
    await navigator.clipboard.writeText(installCommand);
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="relative overflow-hidden text-gray-900 dark:text-gray-100">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-600/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-96 h-72 w-72 rounded-full bg-violet-300/20 blur-3xl dark:bg-violet-700/10"
        aria-hidden="true"
      />

      <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-2 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/50 dark:text-indigo-300">
            <Sparkles size={15} aria-hidden="true" />
            Modern React components, thoughtfully built
          </div>

          <h1 className="text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Build interfaces that feel{" "}
            <span className="text-indigo-600 dark:text-indigo-400">
              effortless.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-400 sm:text-xl">
            Ease UI is a modern, accessible React component library built for
            teams that want polished interfaces without giving up flexibility.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/components/button"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950"
            >
              Explore components
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a
              href="#quick-start"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white/70 px-6 py-3 font-semibold text-gray-800 backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white dark:border-gray-700 dark:bg-gray-900/70 dark:text-gray-100 dark:hover:bg-gray-800"
            >
              <Code2 size={18} aria-hidden="true" />
              Quick start
            </a>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-600 dark:text-gray-400">
            {["TypeScript first", "Dark mode", "Composable APIs"].map(
              (item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                    <Check size={13} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </span>
              ),
            )}
          </div>
        </div>

        <div
          className="relative mx-auto w-full max-w-xl"
          aria-label="Ease UI component preview"
        >
          <div className="absolute -inset-4 rounded-3xl bg-indigo-500/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-indigo-950/10 dark:border-gray-700 dark:bg-gray-900 dark:shadow-black/30">
            <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 dark:border-gray-700">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="text-xs font-medium text-gray-400">
                component-preview.tsx
              </span>
              <span className="w-10" />
            </div>

            <div className="grid min-h-80 place-items-center bg-gray-50 p-6 dark:bg-gray-950/60 sm:p-10">
              <div className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-5 shadow-xl dark:border-gray-700 dark:bg-gray-800">
                <div className="mb-5 flex items-start justify-between">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      Team plan
                    </span>
                    <h2 className="mt-1 text-xl font-bold">Ship together</h2>
                  </div>
                  <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    Popular
                  </span>
                </div>
                <p className="text-sm leading-6 text-gray-500 dark:text-gray-400">
                  Everything your team needs to build consistent product
                  experiences.
                </p>
                <div className="my-5 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                  <div className="h-full w-3/4 rounded-full bg-indigo-600" />
                </div>
                <button
                  type="button"
                  className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20"
                >
                  Start building
                </button>
              </div>
            </div>

            <div className="border-t border-gray-200 bg-gray-950 px-5 py-4 font-mono text-xs leading-6 dark:border-gray-700">
              <p>
                <span className="text-violet-400">import</span>{" "}
                <span className="text-gray-200">{"{ Button, Card }"}</span>{" "}
                <span className="text-violet-400">from</span>{" "}
                <span className="text-emerald-400">&quot;ease-ui&quot;</span>
              </p>
              <p className="text-gray-400">
                &lt;<span className="text-indigo-300">Button</span>{" "}
                <span className="text-sky-300">variant</span>=
                <span className="text-emerald-400">&quot;primary&quot;</span>
                &gt; Ship it &lt;/
                <span className="text-indigo-300">Button</span>&gt;
              </p>
            </div>
          </div>

          <div className="absolute -right-3 -top-5 hidden items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold shadow-lg dark:border-gray-700 dark:bg-gray-800 sm:flex">
            <Zap size={16} className="text-amber-500" aria-hidden="true" />
            Fast by default
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-2 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-gray-200 bg-white/60 p-5 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-900/50 sm:grid-cols-4 sm:p-7">
          {[
            ["13+", "Components"],
            ["100%", "TypeScript"],
            ["2", "Color themes"],
            ["MIT", "Open source"],
          ].map(([value, label]) => (
            <div key={label} className="text-center">
              <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400 sm:text-3xl">
                {value}
              </div>
              <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="components"
        className="relative mx-auto max-w-7xl px-2 py-20 sm:px-6 lg:px-8"
      >
        <div className="max-w-2xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
            Component collection
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            The building blocks are ready.
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600 dark:text-gray-400">
            Start with a solid foundation, then customize each component to
            match your product and brand.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {componentGroups.map((group) => {
            const Icon = group.icon;
            return (
              <Link
                key={group.name}
                to={group.href}
                className="group rounded-2xl border border-gray-200 bg-white/70 p-5 shadow-sm backdrop-blur-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-950/5 dark:border-gray-800 dark:bg-gray-900/70 dark:hover:border-indigo-700"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-950 dark:text-indigo-400">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-gray-400">
                    {group.count}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{group.name}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  {group.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                  View components
                  <ArrowRight
                    size={15}
                    className="transition group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section
        id="about"
        className="relative border-y border-gray-200 bg-gray-50/70 dark:border-gray-800 dark:bg-gray-900/40"
      >
        <div className="mx-auto max-w-7xl px-2 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
              Designed for real products
            </span>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">
              Less setup. More thoughtful interfaces.
            </h2>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article key={feature.title}>
                  <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="font-bold">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="quick-start"
        className="relative mx-auto max-w-7xl px-2 py-20 sm:px-6 lg:px-8"
      >
        <div className="grid overflow-hidden rounded-3xl border border-gray-800 bg-gray-950 shadow-2xl lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col justify-center p-7 text-white sm:p-10 lg:p-12">
            <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
              <Zap size={22} aria-hidden="true" />
            </span>
            <h2 className="text-3xl font-black tracking-tight">
              Up and running in minutes.
            </h2>
            <p className="mt-4 leading-7 text-gray-400">
              Install the package, import the generated stylesheet once, and
              start composing production-ready components.
            </p>
            <Link
              to="/components/button"
              className="mt-7 inline-flex items-center gap-2 font-semibold text-indigo-300 hover:text-indigo-200"
            >
              Read the component docs
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="border-t border-gray-800 bg-black/30 p-5 font-mono text-sm lg:border-l lg:border-t-0 sm:p-8">
            <div className="mb-5 flex items-center justify-between rounded-lg border border-gray-800 bg-gray-900 px-4 py-3">
              <code className="text-gray-300">
                <span className="text-indigo-400">$</span> {installCommand}
              </code>
              <button
                type="button"
                onClick={copyInstallCommand}
                className="rounded-md p-1.5 text-gray-400 transition hover:bg-gray-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                aria-label={
                  copied
                    ? "Installation command copied"
                    : "Copy installation command"
                }
              >
                {copied ? (
                  <Check size={17} className="text-emerald-400" />
                ) : (
                  <Copy size={17} />
                )}
              </button>
            </div>
            <div className="space-y-1 rounded-lg border border-gray-800 bg-gray-900 p-5 leading-6">
              <p>
                <span className="text-violet-400">import</span>{" "}
                <span className="text-gray-200">{"{ Button }"}</span>{" "}
                <span className="text-violet-400">from</span>{" "}
                <span className="text-emerald-400">&quot;ease-ui&quot;</span>;
              </p>
              <p>
                <span className="text-violet-400">import</span>{" "}
                <span className="text-emerald-400">
                  &quot;ease-ui/style.css&quot;
                </span>
                ;
              </p>
              <p className="pt-3 text-gray-300">
                &lt;<span className="text-indigo-300">Button</span>{" "}
                <span className="text-sky-300">variant</span>=
                <span className="text-emerald-400">&quot;primary&quot;</span>
                &gt;
              </p>
              <p className="pl-5 text-gray-300">Create project</p>
              <p className="text-gray-300">
                &lt;/<span className="text-indigo-300">Button</span>&gt;
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-5xl px-2 py-20 text-center sm:px-6">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
          <Sparkles size={23} aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-3xl font-black tracking-tight sm:text-4xl">
          Ready to make something great?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
          Explore the library, copy an example, and shape it into an interface
          that feels uniquely yours.
        </p>
        <Link
          to="/components/button"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
        >
          Browse all components
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>

      <footer className="relative border-t border-gray-200 py-8 text-center text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
        <p>Ease UI · Accessible React components for modern products.</p>
      </footer>
    </div>
  );
};

export default HomePage;
