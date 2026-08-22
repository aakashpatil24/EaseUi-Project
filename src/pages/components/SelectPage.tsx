import { useState } from "react";
import { Select } from "@/components/Select";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Globe, User, Shield, Laptop, Smartphone, Tablet } from "lucide-react";

const SelectPage = () => {
  const [role, setRole] = useState("admin");
  const [skills, setSkills] = useState<(string | number)[]>([
    "react",
    "typescript",
    "tailwind",
  ]);
  const [frameworks, setFrameworks] = useState<(string | number)[]>([
    "next",
    "vue",
  ]);
  const [country, setCountry] = useState("us");
  const [device, setDevice] = useState("laptop");

  const roles = [
    { label: "Admin", value: "admin", icon: <Shield size={16} /> },
    { label: "Editor", value: "editor", icon: <User size={16} /> },
    { label: "Viewer", value: "viewer", icon: <User size={16} /> },
    { label: "Guest (Disabled)", value: "guest", disabled: true },
  ];

  const skillOptions = [
    { label: "React", value: "react" },
    { label: "TypeScript", value: "typescript" },
    { label: "Tailwind CSS", value: "tailwind" },
    { label: "Node.js", value: "node" },
    { label: "GraphQL", value: "graphql" },
    { label: "Next.js", value: "next" },
    { label: "Docker", value: "docker" },
    { label: "PostgreSQL", value: "postgres" },
  ];

  const frameworkOptions = [
    { label: "Next.js", value: "next" },
    { label: "React", value: "react" },
    { label: "Vue.js", value: "vue" },
    { label: "Svelte", value: "svelte" },
    { label: "Angular", value: "angular" },
    { label: "Remix", value: "remix" },
    { label: "Astro", value: "astro" },
  ];

  const countryOptions = [
    { label: "United States", value: "us" },
    { label: "Germany", value: "de" },
    { label: "United Kingdom", value: "uk" },
    { label: "France", value: "fr" },
    { label: "Japan", value: "jp" },
    { label: "Canada", value: "ca" },
    { label: "Australia", value: "au" },
    { label: "India", value: "in" },
  ];

  const deviceOptions = [
    { label: "Laptop", value: "laptop", icon: <Laptop size={16} /> },
    { label: "Smartphone", value: "phone", icon: <Smartphone size={16} /> },
    { label: "Tablet", value: "tablet", icon: <Tablet size={16} /> },
  ];

  const basicUsageCode = `import { useState } from "react";
import { Select } from "@/components/Select";

const [role, setRole] = useState("admin");

const roles = [
  { label: "Admin", value: "admin" },
  { label: "Editor", value: "editor" },
  { label: "Viewer", value: "viewer" },
  { label: "Guest", value: "guest", disabled: true },
];

<Select
  label="User Role"
  options={roles}
  value={role}
  onChange={setRole}
  placeholder="Select role"
/>`;

  const multiselectCode = `import { useState } from "react";
import { Select } from "@/components/Select";

const [skills, setSkills] = useState(["react", "typescript"]);

<Select
  label="Skills & Tech Stack"
  options={skillOptions}
  value={skills}
  onChange={setSkills}
  multiple
  clearable
  placeholder="Select multiple skills"
/>`;

  const chipsCode = `import { useState } from "react";
import { Select } from "@/components/Select";

const [frameworks, setFrameworks] = useState(["next", "vue"]);

{/* Multiple selections rendered as individual removable chips */}
<Select
  label="Frameworks (Chips Display)"
  options={frameworkOptions}
  value={frameworks}
  onChange={setFrameworks}
  multiple
  chips
  clearable
  placeholder="Pick frameworks"
/>`;

  const searchableCode = `import { useState } from "react";
import { Select } from "@/components/Select";
import { Globe } from "lucide-react";

const [country, setCountry] = useState("us");

{/* Includes an inline search box inside the dropdown menu */}
<Select
  label="Country"
  options={countryOptions}
  value={country}
  onChange={setCountry}
  searchable
  clearable
  prefix={<Globe size={16} />}
  placeholder="Search and pick country"
/>`;

  const variantsCode = `import { Select } from "@/components/Select";

<div className="flex flex-col gap-5 w-full max-w-sm">
  <Select label="Outlined (Default)" variant="outlined" options={roles} defaultValue="admin" />
  <Select label="Filled" variant="filled" options={roles} defaultValue="admin" />
  <Select label="Standard" variant="standard" options={roles} defaultValue="admin" />
</div>`;

  const propsData = [
    {
      prop: "options",
      type: "RawOption[] (string[] | { label, value, disabled?, icon? }[])",
      default: "[]",
      description: "Array of selectable options for the dropdown.",
    },
    {
      prop: "value",
      type: "string | number | (string | number)[]",
      default: "undefined",
      description: "Controlled selected value (or array of values when multiple=true).",
    },
    {
      prop: "defaultValue",
      type: "string | number | (string | number)[]",
      default: "undefined",
      description: "Uncontrolled initial selected value.",
    },
    {
      prop: "onChange",
      type: "(value: any) => void",
      default: "-",
      description: "Callback triggered when an option or multiple options are selected.",
    },
    {
      prop: "multiple",
      type: "boolean",
      default: "false",
      description: "Enables multi-selection mode with checkbox indicators.",
    },
    {
      prop: "chips",
      type: "boolean",
      default: "false",
      description: "In multiselect mode, renders selected items as removable chip badges.",
    },
    {
      prop: "searchable",
      type: "boolean",
      default: "false",
      description: "Adds an inline search/filter input at the top of the dropdown menu.",
    },
    {
      prop: "clearable",
      type: "boolean",
      default: "false",
      description: "Displays a clear (X) button to reset selections.",
    },
    {
      prop: "variant",
      type: `"outlined" | "filled" | "standard"`,
      default: `"outlined"`,
      description: "Material UI inspired surface and border style.",
    },
    {
      prop: "size",
      type: `"sm" | "md" | "lg"`,
      default: `"md"`,
      description: "Controls height, padding, and typography scale.",
    },
    {
      prop: "prefix",
      type: "React.ReactNode",
      default: "-",
      description: "Leading icon or adornment placed inside the trigger.",
    },
    {
      prop: "placeholder",
      type: "string",
      default: `"Select an option"`,
      description: "Placeholder text rendered when no option is selected.",
    },
    {
      prop: "maxChips",
      type: "number",
      default: "-",
      description: "Max number of chips to display before showing e.g. '+2 more'.",
    },
    {
      prop: "disabled",
      type: "boolean",
      default: "false",
      description: "Disables interaction with the select dropdown.",
    },
    {
      prop: "label",
      type: "string",
      default: "-",
      description: "Label text rendered above the select input.",
    },
    {
      prop: "hint",
      type: "string",
      default: "-",
      description: "Helper text rendered below the input.",
    },
    {
      prop: "error",
      type: "string",
      default: "-",
      description: "Error message that renders red error borders.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <h1
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Select
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          A Material UI-inspired Select component supporting single and
          multi-selection, removable chips, search filtering, option icons,
          portal-based popovers, and multiple design variants.
        </p>
      </header>

      {/* 1. Basic Single Select */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="w-full max-w-xs">
            <Select
              label="User Role"
              options={roles}
              value={role}
              onChange={(value: string | number) => setRole(String(value))}
              placeholder="Select role"
              hint={`Selected value: "${role}"`}
            />
          </div>
        </ComponentDemo>
      </section>

      {/* 2. MultiSelect */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">MultiSelect</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Set <code>multiple</code> to enable multiple choice with checkboxes.
        </p>
        <ComponentDemo code={multiselectCode}>
          <div className="w-full max-w-sm">
            <Select
              label="Skills & Tech Stack"
              options={skillOptions}
              value={skills}
              onChange={setSkills}
              multiple
              clearable
              placeholder="Select skills"
              hint={`${skills.length} item(s) selected`}
            />
          </div>
        </ComponentDemo>
      </section>

      {/* 3. MultiSelect with Chips */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">MultiSelect with Chips</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Combine <code>multiple</code> and <code>chips</code> to render
          selected items as styled pills with delete buttons.
        </p>
        <ComponentDemo code={chipsCode}>
          <div className="w-full max-w-sm">
            <Select
              label="Frameworks"
              options={frameworkOptions}
              value={frameworks}
              onChange={setFrameworks}
              multiple
              chips
              clearable
              placeholder="Pick frameworks"
            />
          </div>
        </ComponentDemo>
      </section>

      {/* 4. Searchable & Prefix */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Searchable & Prefix Icon</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Add <code>searchable</code> to embed a live filter input in the
          dropdown, and <code>prefix</code> for leading icons.
        </p>
        <ComponentDemo code={searchableCode}>
          <div className="w-full max-w-xs">
            <Select
              label="Country"
              options={countryOptions}
              value={country}
              onChange={(value: string | number) => setCountry(String(value))}
              searchable
              clearable
              prefix={<Globe size={16} />}
              placeholder="Search and pick country"
            />
          </div>
        </ComponentDemo>
      </section>

      {/* 5. Variants */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Variants</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Available in Material UI styled <code>outlined</code>,{" "}
          <code>filled</code>, and <code>standard</code>.
        </p>
        <ComponentDemo code={variantsCode}>
          <div className="flex flex-col gap-6 w-full max-w-xs">
            <Select
              label="Outlined (Default)"
              variant="outlined"
              options={deviceOptions}
              value={device}
              onChange={(value: string | number) => setDevice(String(value))}
            />
            <Select
              label="Filled"
              variant="filled"
              options={deviceOptions}
              value={device}
              onChange={(value: string | number) => setDevice(String(value))}
            />
            <Select
              label="Standard"
              variant="standard"
              options={deviceOptions}
              value={device}
              onChange={(value: string | number) => setDevice(String(value))}
            />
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

export default SelectPage;
