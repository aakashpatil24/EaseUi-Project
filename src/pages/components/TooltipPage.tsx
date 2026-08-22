import { Tooltip } from "@/components/Tooltip";
import { Button } from "@/components/Button";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const TooltipPage = () => {
  const positionsCode = `import { Tooltip } from "@/components/Tooltip";
import { Button } from "@/components/Button";

<div className="flex gap-4 items-center flex-wrap">
  <Tooltip content="Tooltip on Top" position="top">
    <Button size="sm" variant="primary">Top</Button>
  </Tooltip>
  <Tooltip content="Tooltip on Bottom" position="bottom">
    <Button size="sm" variant="secondary">Bottom</Button>
  </Tooltip>
  <Tooltip content="Tooltip on Left" position="left">
    <Button size="sm" variant="outline">Left</Button>
  </Tooltip>
  <Tooltip content="Tooltip on Right" position="right">
    <Button size="sm" variant="dark">Right</Button>
  </Tooltip>
</div>`;

  const variantsCode = `import { Tooltip } from "@/components/Tooltip";
import { Button } from "@/components/Button";

<div className="flex gap-4 items-center flex-wrap">
  <Tooltip content="Dark variant" variant="dark">
    <Button size="sm" variant="outline">Dark</Button>
  </Tooltip>
  <Tooltip content="Light variant" variant="light">
    <Button size="sm" variant="outline">Light</Button>
  </Tooltip>
  <Tooltip content="Primary variant" variant="primary">
    <Button size="sm" variant="primary">Primary</Button>
  </Tooltip>
  <Tooltip content="Outline variant" variant="outline">
    <Button size="sm" variant="outline">Outline</Button>
  </Tooltip>
</div>`;

  const clickTriggerCode = `import { Tooltip } from "@/components/Tooltip";
import { Button } from "@/components/Button";

<Tooltip content="Click again to hide!" trigger="click" variant="primary">
  <Button size="sm" variant="secondary">Click Me</Button>
</Tooltip>`;

  const propsData = [
    {
      prop: "content",
      type: "React.ReactNode",
      default: "-",
      description: "Content to display inside the tooltip popup.",
    },
    {
      prop: "position",
      type: `"top" | "bottom" | "left" | "right"`,
      default: `"top"`,
      description: "Placement position of the tooltip relative to its trigger.",
    },
    {
      prop: "variant",
      type: `"dark" | "light" | "primary" | "outline" | "glass"`,
      default: `"dark"`,
      description: "Visual theme style of the tooltip container.",
    },
    {
      prop: "size",
      type: `"sm" | "md" | "lg"`,
      default: `"md"`,
      description: "Controls the padding and font size of the tooltip.",
    },
    {
      prop: "trigger",
      type: `"hover" | "click" | "focus"`,
      default: `"hover"`,
      description: "User interaction event that toggles the tooltip.",
    },
    {
      prop: "arrow",
      type: "boolean",
      default: "true",
      description: "Whether to render a pointing arrow indicator.",
    },
    {
      prop: "delay",
      type: "number",
      default: "100",
      description: "Delay in milliseconds before the tooltip appears on hover.",
    },
    {
      prop: "disabled",
      type: "boolean",
      default: "false",
      description: "Disables showing the tooltip.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <h1
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Tooltip
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          A floating label that displays contextual information when users hover, focus, or click an element.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Positions</h2>
        <ComponentDemo code={positionsCode}>
          <div className="flex gap-6 items-center justify-center flex-wrap py-6">
            <Tooltip content="Tooltip on Top" position="top">
              <Button size="sm" variant="primary">
                Top
              </Button>
            </Tooltip>
            <Tooltip content="Tooltip on Bottom" position="bottom">
              <Button size="sm" variant="secondary">
                Bottom
              </Button>
            </Tooltip>
            <Tooltip content="Tooltip on Left" position="left">
              <Button size="sm" variant="outline">
                Left
              </Button>
            </Tooltip>
            <Tooltip content="Tooltip on Right" position="right">
              <Button size="sm" variant="dark">
                Right
              </Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Variants</h2>
        <ComponentDemo code={variantsCode}>
          <div className="flex gap-6 items-center justify-center flex-wrap py-6">
            <Tooltip content="Dark variant" variant="dark">
              <Button size="sm" variant="outline">
                Dark
              </Button>
            </Tooltip>
            <Tooltip content="Light variant" variant="light">
              <Button size="sm" variant="outline">
                Light
              </Button>
            </Tooltip>
            <Tooltip content="Primary variant" variant="primary">
              <Button size="sm" variant="primary">
                Primary
              </Button>
            </Tooltip>
            <Tooltip content="Outline variant" variant="outline">
              <Button size="sm" variant="outline">
                Outline
              </Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Click Trigger</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Set <code>trigger="click"</code> to toggle tooltip visibility on user click.
        </p>
        <ComponentDemo code={clickTriggerCode}>
          <div className="flex items-center justify-center py-6">
            <Tooltip content="Click again to hide!" trigger="click" variant="primary">
              <Button size="sm" variant="secondary">
                Click Me
              </Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default TooltipPage;
