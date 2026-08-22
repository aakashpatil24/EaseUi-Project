import { useState } from "react";
import { Toggle, ToggleButton, ToggleButtonGroup } from "@/components/Toggle";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import {
  Sun,
  Moon,
  Check,
  X,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  Grid,
} from "lucide-react";

const TogglePage = () => {
  const [airplaneMode, setAirplaneMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [themeDark, setThemeDark] = useState(false);

  const [textAlign, setTextAlign] = useState("left");
  const [formats, setFormats] = useState<(string | number)[]>([
    "bold",
    "italic",
  ]);
  const [viewMode, setViewMode] = useState("grid");

  const basicUsageCode = `import { useState } from "react";
import { Toggle } from "@/components/Toggle";

const [notifications, setNotifications] = useState(true);

<Toggle
  checked={notifications}
  onChange={setNotifications}
  label="Enable Notifications"
  description="Receive realtime activity updates"
/>`;

  const switchVariantsCode = `import { Toggle } from "@/components/Toggle";

<div className="flex flex-col gap-4">
  <Toggle label="Primary (Default)" variant="primary" defaultChecked />
  <Toggle label="Success" variant="success" defaultChecked />
  <Toggle label="Danger" variant="danger" defaultChecked />
  <Toggle label="Dark" variant="dark" defaultChecked />
</div>`;

  const switchIconsCode = `import { Toggle } from "@/components/Toggle";
import { Sun, Moon, Check, X } from "lucide-react";

{/* Theme toggle with sun & moon thumb icons */}
<Toggle
  checked={themeDark}
  onChange={setThemeDark}
  size="lg"
  variant="dark"
  thumbIcon={(checked) => (checked ? <Moon size={12} /> : <Sun size={12} />)}
  label="Dark Mode Switch"
/>

{/* Check / X status toggle */}
<Toggle
  defaultChecked
  size="md"
  variant="success"
  thumbIcon={(checked) => (checked ? <Check size={12} /> : <X size={12} />)}
  label="Auto-save Changes"
/>`;

  const toggleButtonGroupCode = `import { useState } from "react";
import { ToggleButton, ToggleButtonGroup } from "@/components/Toggle";
import { AlignLeft, AlignCenter, AlignRight, AlignJustify } from "lucide-react";

const [textAlign, setTextAlign] = useState("left");

{/* Single selection segmented button group */}
<ToggleButtonGroup
  value={textAlign}
  onChange={setTextAlign}
  variant="outlined"
>
  <ToggleButton value="left"><AlignLeft size={16} /> Left</ToggleButton>
  <ToggleButton value="center"><AlignCenter size={16} /> Center</ToggleButton>
  <ToggleButton value="right"><AlignRight size={16} /> Right</ToggleButton>
  <ToggleButton value="justify"><AlignJustify size={16} /> Justify</ToggleButton>
</ToggleButtonGroup>`;

  const multiToggleCode = `import { useState } from "react";
import { ToggleButton, ToggleButtonGroup } from "@/components/Toggle";
import { Bold, Italic, Underline } from "lucide-react";

const [formats, setFormats] = useState(["bold", "italic"]);

{/* Multi-selection toggle button group */}
<ToggleButtonGroup
  value={formats}
  onChange={setFormats}
  multiple
  variant="filled"
>
  <ToggleButton value="bold"><Bold size={16} /></ToggleButton>
  <ToggleButton value="italic"><Italic size={16} /></ToggleButton>
  <ToggleButton value="underline"><Underline size={16} /></ToggleButton>
</ToggleButtonGroup>`;

  const propsData = [
    {
      prop: "checked",
      type: "boolean",
      default: "undefined",
      description: "Controlled boolean toggle state.",
    },
    {
      prop: "defaultChecked",
      type: "boolean",
      default: "false",
      description: "Uncontrolled initial toggle state.",
    },
    {
      prop: "onChange",
      type: "(checked: boolean) => void",
      default: "-",
      description: "Callback fired when toggle state changes.",
    },
    {
      prop: "variant",
      type: `"primary" | "success" | "danger" | "dark"`,
      default: `"primary"`,
      description: "Active accent track color.",
    },
    {
      prop: "size",
      type: `"sm" | "md" | "lg"`,
      default: `"md"`,
      description: "Controls the dimensions of the track and sliding thumb.",
    },
    {
      prop: "label",
      type: "React.ReactNode",
      default: "-",
      description: "Label text rendered adjacent to the switch.",
    },
    {
      prop: "description",
      type: "React.ReactNode",
      default: "-",
      description: "Secondary helper description below the label.",
    },
    {
      prop: "labelPosition",
      type: `"left" | "right"`,
      default: `"right"`,
      description: "Placement of label relative to the switch track.",
    },
    {
      prop: "thumbIcon",
      type: "ReactNode | ((checked: boolean) => ReactNode)",
      default: "-",
      description:
        "Custom icon or dynamic render function placed inside the thumb.",
    },
    {
      prop: "disabled",
      type: "boolean",
      default: "false",
      description: "Disables interaction with the switch.",
    },
    {
      prop: "ToggleButtonGroup.multiple",
      type: "boolean",
      default: "false",
      description: "Allows selecting multiple toggle buttons in a group.",
    },
    {
      prop: "ToggleButtonGroup.variant",
      type: `"outlined" | "filled" | "soft"`,
      default: `"outlined"`,
      description: "Surface and border styling for the segmented group.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <h1
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Toggle & Switch
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Switch toggles and segmented ToggleButton groups for binary states and
          multi-option controls.
        </p>
      </header>

      {/* 1. Basic Switch */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Switch Usage</h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="w-full max-w-sm flex flex-col gap-4">
            <Toggle
              checked={notifications}
              onChange={setNotifications}
              label="Enable Notifications"
              description="Receive realtime activity updates"
            />
            <Toggle
              checked={airplaneMode}
              onChange={setAirplaneMode}
              label="Airplane Mode"
              description="Disable all wireless connections"
            />
          </div>
        </ComponentDemo>
      </section>

      {/* 2. Switch Variants */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Switch Variants</h2>
        <ComponentDemo code={switchVariantsCode}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Toggle label="Primary" variant="primary" defaultChecked />
            <Toggle label="Success" variant="success" defaultChecked />
            <Toggle label="Danger" variant="danger" defaultChecked />
            <Toggle label="Dark" variant="dark" defaultChecked />
          </div>
        </ComponentDemo>
      </section>

      {/* 3. Thumb Icons */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Thumb Icons & Sizes</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Pass custom icons or a dynamic render function via{" "}
          <code>thumbIcon</code>.
        </p>
        <ComponentDemo code={switchIconsCode}>
          <div className="flex flex-col gap-5 w-full max-w-sm">
            <Toggle
              checked={themeDark}
              onChange={setThemeDark}
              size="lg"
              variant="dark"
              thumbIcon={(checked) =>
                checked ? <Moon size={12} /> : <Sun size={12} />
              }
              label="Dark Mode Switch"
              description="Large size with dynamic sun/moon icons"
            />

            <Toggle
              defaultChecked
              size="md"
              variant="success"
              thumbIcon={(checked) =>
                checked ? <Check size={12} /> : <X size={12} />
              }
              label="Auto-save Changes"
            />

            <Toggle size="sm" defaultChecked label="Small switch (sm)" />
          </div>
        </ComponentDemo>
      </section>

      {/* 4. Toggle Button Group (Single Selection) */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">ToggleButton Group</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Segmented control button group for mutually exclusive options.
        </p>
        <ComponentDemo code={toggleButtonGroupCode}>
          <div className="flex flex-col gap-4 items-center">
            <ToggleButtonGroup
              value={textAlign}
              onChange={(value: string | number) => setTextAlign(String(value))}
              variant="outlined"
            >
              <ToggleButton value="left">
                <AlignLeft size={16} /> Left
              </ToggleButton>
              <ToggleButton value="center">
                <AlignCenter size={16} /> Center
              </ToggleButton>
              <ToggleButton value="right">
                <AlignRight size={16} /> Right
              </ToggleButton>
              <ToggleButton value="justify">
                <AlignJustify size={16} /> Justify
              </ToggleButton>
            </ToggleButtonGroup>

            <span className="text-xs text-gray-500 dark:text-gray-400">
              Active alignment:{" "}
              <strong className="text-indigo-600 dark:text-indigo-400">
                {textAlign}
              </strong>
            </span>
          </div>
        </ComponentDemo>
      </section>

      {/* 5. Multiple Toggle Buttons & Variants */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Multiple Selection & Styles</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Combine <code>multiple</code> with <code>filled</code> or{" "}
          <code>soft</code> variants.
        </p>
        <ComponentDemo code={multiToggleCode}>
          <div className="flex flex-col gap-6 items-center">
            {/* Filled variant for text formatting */}
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Filled Variant (Multiple)
              </span>
              <ToggleButtonGroup
                value={formats}
                onChange={setFormats}
                multiple
                variant="filled"
              >
                <ToggleButton value="bold" aria-label="Bold">
                  <Bold size={16} />
                </ToggleButton>
                <ToggleButton value="italic" aria-label="Italic">
                  <Italic size={16} />
                </ToggleButton>
                <ToggleButton value="underline" aria-label="Underline">
                  <Underline size={16} />
                </ToggleButton>
              </ToggleButtonGroup>
            </div>

            {/* Soft variant */}
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Soft Variant (Single)
              </span>
              <ToggleButtonGroup
                value={viewMode}
                onChange={(value: string | number) =>
                  setViewMode(String(value))
                }
                variant="soft"
              >
                <ToggleButton value="list">
                  <List size={16} /> List
                </ToggleButton>
                <ToggleButton value="grid">
                  <Grid size={16} /> Grid
                </ToggleButton>
              </ToggleButtonGroup>
            </div>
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

export default TogglePage;
