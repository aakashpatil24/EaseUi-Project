import { useState } from "react";
import { Slider } from "@/components/Slider";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Volume2, VolumeX } from "lucide-react";

const SliderPage = () => {
  const [volume, setVolume] = useState(65);
  const [priceRange, setPriceRange] = useState<[number, number]>([20, 80]);
  const [stepValue, setStepValue] = useState(40);

  const customMarks = [
    { value: 0, label: "0°C" },
    { value: 20, label: "20°C" },
    { value: 40, label: "40°C" },
    { value: 80, label: "80°C" },
    { value: 100, label: "100°C" },
  ];

  const basicUsageCode = `import { useState } from "react";
import { Slider } from "@/components/Slider";

const [volume, setVolume] = useState(65);

<Slider
  label="Volume Control"
  value={volume}
  onChange={setVolume}
  valueLabelFormat={(v) => \`\${v}%\`}
/>`;

  const rangeCode = `import { useState } from "react";
import { Slider } from "@/components/Slider";

const [priceRange, setPriceRange] = useState<[number, number]>([20, 80]);

{/* Dual-thumb Range Slider */}
<Slider
  label="Price Filter"
  value={priceRange}
  onChange={setPriceRange}
  min={0}
  max={100}
  valueLabelFormat={(v) => \`$\${v}\`}
/>`;

  const marksCode = `import { useState } from "react";
import { Slider } from "@/components/Slider";

const marks = [
  { value: 0, label: "0°C" },
  { value: 20, label: "20°C" },
  { value: 40, label: "40°C" },
  { value: 80, label: "80°C" },
  { value: 100, label: "100°C" },
];

{/* Discrete Steps with Marked Labels */}
<Slider
  label="Temperature"
  step={10}
  marks={marks}
  defaultValue={40}
  valueLabelFormat={(v) => \`\${v}°C\`}
/>`;

  const variantsCode = `import { Slider } from "@/components/Slider";

<div className="flex flex-col gap-6 w-full max-w-sm">
  <Slider label="Primary (Default)" variant="primary" defaultValue={60} />
  <Slider label="Success" variant="success" defaultValue={75} />
  <Slider label="Danger" variant="danger" defaultValue={30} />
  <Slider label="Dark" variant="dark" defaultValue={90} />
</div>`;

  const sizesCode = `import { Slider } from "@/components/Slider";

<div className="flex flex-col gap-6 w-full max-w-sm">
  <Slider label="Small (sm)" size="sm" defaultValue={40} />
  <Slider label="Medium (md)" size="md" defaultValue={60} />
  <Slider label="Large (lg)" size="lg" defaultValue={80} />
</div>`;

  const propsData = [
    {
      prop: "value",
      type: "number | [number, number]",
      default: "undefined",
      description:
        "Controlled slider value (single number or [min, max] range tuple).",
    },
    {
      prop: "defaultValue",
      type: "number | [number, number]",
      default: "0",
      description: "Uncontrolled initial slider value.",
    },
    {
      prop: "onChange",
      type: "(value: number | [number, number]) => void",
      default: "-",
      description:
        "Callback fired continuously while dragging or on arrow key presses.",
    },
    {
      prop: "min",
      type: "number",
      default: "0",
      description: "Minimum allowable value on the track.",
    },
    {
      prop: "max",
      type: "number",
      default: "100",
      description: "Maximum allowable value on the track.",
    },
    {
      prop: "step",
      type: "number",
      default: "1",
      description: "Granularity step jump between selectable values.",
    },
    {
      prop: "marks",
      type: "boolean | { value: number; label?: ReactNode }[]",
      default: "false",
      description:
        "Displays tick marks along the track and optional text labels below.",
    },
    {
      prop: "tooltip",
      type: `"auto" | "always" | "none"`,
      default: `"auto"`,
      description:
        "When the floating value label tooltip appears above the thumb.",
    },
    {
      prop: "valueLabelFormat",
      type: "(value: number) => ReactNode",
      default: "(v) => v",
      description:
        "Custom formatting function for the value display and floating tooltip.",
    },
    {
      prop: "variant",
      type: `"primary" | "success" | "danger" | "dark"`,
      default: `"primary"`,
      description: "Filled track and focus ring color theme.",
    },
    {
      prop: "size",
      type: `"sm" | "md" | "lg"`,
      default: `"md"`,
      description:
        "Controls the thickness of the track and diameter of the thumb.",
    },
    {
      prop: "disabled",
      type: "boolean",
      default: "false",
      description: "Disables user interaction with the slider.",
    },
    {
      prop: "label",
      type: "string",
      default: "-",
      description: "Label text rendered above the slider.",
    },
    {
      prop: "hint",
      type: "string",
      default: "-",
      description: "Helper text rendered below the slider.",
    },
    {
      prop: "error",
      type: "string",
      default: "-",
      description: "Error message that colors the feedback text.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <h1
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Slider
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Continuous and discrete sliders for selecting single values or ranges,
          with tick marks, step increments, and floating tooltips.
        </p>
      </header>

      {/* 1. Basic Single Slider */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="w-full max-w-sm flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <VolumeX size={18} className="text-gray-400 shrink-0" />
              <Slider
                label="Volume"
                value={volume}
                onChange={setVolume}
                valueLabelFormat={(v) => `${v}%`}
              />
              <Volume2 size={18} className="text-gray-400 shrink-0" />
            </div>
          </div>
        </ComponentDemo>
      </section>

      {/* 2. Range Slider */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Range Slider</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Pass a two-number tuple <code>[min, max]</code> to render two
          independent dragging thumbs.
        </p>
        <ComponentDemo code={rangeCode}>
          <div className="w-full max-w-sm flex flex-col gap-2">
            <Slider
              label="Budget Range ($)"
              value={priceRange}
              onChange={setPriceRange}
              min={0}
              max={100}
              valueLabelFormat={(v) => `$${v}`}
              hint="Select your minimum and maximum target price"
            />
          </div>
        </ComponentDemo>
      </section>

      {/* 3. Steps & Custom Marks */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Discrete Steps & Marks</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Snap to precise step increments with marked labels along the track.
        </p>
        <ComponentDemo code={marksCode}>
          <div className="w-full max-w-sm pb-4">
            <Slider
              label="Temperature Target"
              value={stepValue}
              onChange={setStepValue}
              step={10}
              marks={customMarks}
              valueLabelFormat={(v) => `${v}°C`}
            />
          </div>
        </ComponentDemo>
      </section>

      {/* 4. Color Variants */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Color Variants</h2>
        <ComponentDemo code={variantsCode}>
          <div className="flex flex-col gap-6 w-full max-w-sm">
            <Slider label="Primary" variant="primary" defaultValue={60} />
            <Slider label="Success" variant="success" defaultValue={75} />
            <Slider label="Danger" variant="danger" defaultValue={30} />
            <Slider label="Dark" variant="dark" defaultValue={90} />
          </div>
        </ComponentDemo>
      </section>

      {/* 5. Sizes */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Sizes</h2>
        <ComponentDemo code={sizesCode}>
          <div className="flex flex-col gap-6 w-full max-w-sm">
            <Slider label="Small Track (sm)" size="sm" defaultValue={40} />
            <Slider label="Medium Track (md)" size="md" defaultValue={60} />
            <Slider label="Large Track (lg)" size="lg" defaultValue={80} />
          </div>
        </ComponentDemo>
      </section>

      {/* 6. API Reference */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default SliderPage;
