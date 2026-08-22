import { Navbar } from "@/components/navbar";
import { Button } from "@/components/Button/Button";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const NavbarPage = () => {
  const basicUsageCode = `import { Navbar } from "@/components/navbar";

<Navbar />`;

  const darkCode = `import { Navbar } from "@/components/navbar";
import { Button } from "@/components/Button/Button";

<Navbar
  variant="dark"
  logo="EaseUI"
  links={[
    { label: "Home", href: "#", active: true },
    { label: "Docs", href: "#" },
    { label: "Pricing", href: "#" },
  ]}
  actions={
    <Button size="sm" variant="primary">
      Sign In
    </Button>
  }
/>`;

  const primaryCode = `import { Navbar } from "@/components/navbar";
import { Button } from "@/components/Button/Button";

<Navbar
  variant="primary"
  size="lg"
  logo="EaseUI"
  actions={
    <Button size="sm" variant="ghost">
      Get Started
    </Button>
  }
/>`;

  const gradientCode = `import { Navbar } from "@/components/navbar";

<Navbar
  variant="gradient"
  animation="slideUp"
  logo="EaseUI"
  links={[
    { label: "Home", href: "#" },
    { label: "About", href: "#" },
    { label: "Contact", href: "#" },
  ]}
/>`;

  const glassCode = `import { Navbar } from "@/components/navbar";

<div className="p-10 bg-linear-to-br from-slate-800 to-indigo-900 rounded-lg">
  <Navbar variant="glass" logo="EaseUI" />
</div>`;

  const outlineCode = `import { Navbar } from "@/components/navbar";

<Navbar variant="outline" bordered={false} logo="EaseUI" />`;

  const stickyCode = `import { Navbar } from "@/components/navbar";

// Sticks to the top of its scroll container
<Navbar sticky variant="light" bordered logo="EaseUI" />`;

  const customCode = `import { Navbar } from "@/components/navbar";
import { Button } from "@/components/Button/Button";

// Pass children to fully override the default logo/links/actions layout
<Navbar variant="dark">
  <span className="font-bold">MyBrand</span>
  <Button size="sm" variant="outline">
    Contact
  </Button>
</Navbar>`;

  const propsData = [
    {
      prop: "variant",
      type: `"light" | "dark" | "primary" | "glass" | "gradient" | "outline" | "transparent"`,
      default: `"light"`,
      description: "The visual style variant of the navbar.",
    },
    {
      prop: "size",
      type: `"sm" | "default" | "lg" | "xl"`,
      default: `"default"`,
      description: "Controls the height of the navbar.",
    },
    {
      prop: "bordered",
      type: "boolean",
      default: "false",
      description: "Adds a bottom border to the navbar.",
    },
    {
      prop: "sticky",
      type: "boolean",
      default: "false",
      description: "Sticks the navbar to the top of the viewport/container.",
    },
    {
      prop: "logo",
      type: "React.ReactNode",
      default: `"Logo"`,
      description: "Content rendered on the left side of the navbar.",
    },
    {
      prop: "links",
      type: "{ label: string; href?: string; onClick?: () => void; active?: boolean }[]",
      default: `[{ label: "Home" }, { label: "About" }, { label: "Customer" }]`,
      description: "Navigation links rendered in the navbar and mobile menu.",
    },
    {
      prop: "actions",
      type: "React.ReactNode",
      default: "-",
      description:
        "Extra content (buttons, avatars, etc.) rendered on the right side.",
    },
    {
      prop: "mobileMenu",
      type: "boolean",
      default: "true",
      description: "Enables the responsive hamburger menu on small screens.",
    },
    {
      prop: "children",
      type: "React.ReactNode",
      default: "-",
      description:
        "Fully custom content that overrides the default logo/links/actions layout.",
    },
    {
      prop: "animation",
      type: '"fadeIn" | "scaleIn" | "slideUp" | "bounceIn" | "none"',
      default: '"fadeIn"',
      description: "Entrance animation played when the navbar mounts.",
    },
    {
      prop: "hoverAnimation",
      type: '"jiggle" | "scale" | "bounce" | "shadowPulse" | "float3D" | "wobbleFollow" | "none"',
      default: '"none"',
      description: "GSAP hover animation applied to the whole navbar.",
    },
    {
      prop: "asChild",
      type: "boolean",
      default: "false",
      description:
        "If true, renders the navbar as a different element using Radix Slot.",
    },
    {
      prop: "className",
      type: "string",
      default: "-",
      description: "Additional custom class names for extended styling.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Navbar
        </p>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          A responsive navigation bar with multiple style variants, a
          configurable logo/links/actions layout, a built-in mobile menu, and
          GSAP-powered animations.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="w-full">
            <Navbar />
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Variants</h2>
        <p className="text-gray-600 dark:text-gray-400">
          The <code>variant</code> prop controls the navbar's visual style.
          Seven variants are available: <code>light</code>, <code>dark</code>,{" "}
          <code>primary</code>, <code>gradient</code>, <code>glass</code>,{" "}
          <code>outline</code> and <code>transparent</code>.
        </p>

        <div className="flex flex-col gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold">Dark</h3>
              <code className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                variant="dark"
              </code>
            </div>
            <ComponentDemo code={darkCode}>
              <div className="w-full">
                <Navbar
                  variant="dark"
                  logo="EaseUI"
                  links={[
                    { label: "Home", href: "#", active: true },
                    { label: "Docs", href: "#" },
                    { label: "Pricing", href: "#" },
                  ]}
                  actions={
                    <Button size="sm" variant="primary">
                      Sign In
                    </Button>
                  }
                />
              </div>
            </ComponentDemo>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold">Primary</h3>
              <code className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                variant="primary"
              </code>
            </div>
            <ComponentDemo code={primaryCode}>
              <div className="w-full">
                <Navbar
                  variant="primary"
                  size="lg"
                  logo="EaseUI"
                  actions={
                    <Button size="sm" variant="ghost">
                      Get Started
                    </Button>
                  }
                />
              </div>
            </ComponentDemo>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold">Gradient</h3>
              <code className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                variant="gradient"
              </code>
            </div>
            <ComponentDemo code={gradientCode}>
              <div className="w-full">
                <Navbar
                  variant="gradient"
                  animation="slideUp"
                  logo="EaseUI"
                  links={[
                    { label: "Home", href: "#" },
                    { label: "About", href: "#" },
                    { label: "Contact", href: "#" },
                  ]}
                />
              </div>
            </ComponentDemo>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold">Glass</h3>
              <code className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                variant="glass"
              </code>
            </div>
            <ComponentDemo code={glassCode}>
              <div className="w-full p-10 bg-linear-to-br from-slate-800 to-indigo-900 rounded-lg">
                <Navbar variant="glass" logo="EaseUI" />
              </div>
            </ComponentDemo>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold">Outline</h3>
              <code className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                variant="outline"
              </code>
            </div>
            <ComponentDemo code={outlineCode}>
              <div className="w-full">
                <Navbar variant="outline" logo="EaseUI" />
              </div>
            </ComponentDemo>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Sticky</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Set <code>sticky</code> to keep the navbar pinned to the top of its
          scroll container.
        </p>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold">Sticky + Bordered</h3>
            <code className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
              sticky bordered
            </code>
          </div>
          <ComponentDemo code={stickyCode}>
            <div className="w-full">
              <Navbar sticky variant="light" bordered logo="EaseUI" />
            </div>
          </ComponentDemo>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Custom Content</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Pass <code>children</code> to fully replace the default
          logo/links/actions layout with your own markup.
        </p>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold">Custom children</h3>
            <code className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
              children
            </code>
          </div>
          <ComponentDemo code={customCode}>
            <div className="w-full">
              <Navbar variant="dark">
                <span className="font-bold">MyBrand</span>
                <Button size="sm" variant="outline">
                  Contact
                </Button>
              </Navbar>
            </div>
          </ComponentDemo>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default NavbarPage;
