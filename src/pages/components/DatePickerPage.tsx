import { useState } from "react";
import { DatePicker } from "@/components/DatePicker";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const DatePickerPage = () => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [variantDate, setVariantDate] = useState<Date | null>(null);

  const basicUsageCode = `import { useState } from "react";
import { DatePicker } from "@/components/DatePicker";

const [date, setDate] = useState<Date | null>(new Date());

<DatePicker
  label="Select Date"
  value={date}
  onChange={setDate}
  placeholder="MM/DD/YYYY"
/>`;

  const variantsCode = `import { DatePicker } from "@/components/DatePicker";

<div className="flex flex-col gap-5 w-full max-w-sm">
  <DatePicker label="Outlined (Default)" variant="outlined" placeholder="Pick a date" />
  <DatePicker label="Filled" variant="filled" placeholder="Pick a date" />
  <DatePicker label="Standard" variant="standard" placeholder="Pick a date" />
</div>`;

  const restrictionsCode = `import { DatePicker } from "@/components/DatePicker";

// Restrict to next 14 days
const today = new Date();
const nextTwoWeeks = new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000);

<DatePicker
  label="Booking Window"
  minDate={today}
  maxDate={nextTwoWeeks}
  hint="Select a date within the next 14 days"
/>`;

  const sizesCode = `import { DatePicker } from "@/components/DatePicker";

<div className="flex flex-col gap-4 w-full max-w-sm">
  <DatePicker label="Small" size="sm" />
  <DatePicker label="Medium (Default)" size="md" />
  <DatePicker label="Large" size="lg" />
</div>`;

  const propsData = [
    {
      prop: "value",
      type: "Date | null",
      default: "undefined",
      description: "Controlled selected date value.",
    },
    {
      prop: "defaultValue",
      type: "Date | null",
      default: "null",
      description: "Uncontrolled initial selected date value.",
    },
    {
      prop: "onChange",
      type: "(date: Date | null) => void",
      default: "-",
      description: "Callback triggered when a date is selected or cleared.",
    },
    {
      prop: "label",
      type: "string",
      default: "-",
      description: "Optional top label text for the input.",
    },
    {
      prop: "variant",
      type: `"outlined" | "filled" | "standard"`,
      default: `"outlined"`,
      description: "Material UI inspired input border and surface style.",
    },
    {
      prop: "size",
      type: `"sm" | "md" | "lg"`,
      default: `"md"`,
      description: "Controls the height and font size of the trigger input.",
    },
    {
      prop: "placeholder",
      type: "string",
      default: `"MM/DD/YYYY"`,
      description: "Placeholder text displayed when no date is selected.",
    },
    {
      prop: "minDate",
      type: "Date",
      default: "-",
      description: "Earliest selectable date. Earlier days are disabled in the calendar.",
    },
    {
      prop: "maxDate",
      type: "Date",
      default: "-",
      description: "Latest selectable date. Later days are disabled in the calendar.",
    },
    {
      prop: "format",
      type: "(date: Date) => string",
      default: `MM/DD/YYYY`,
      description: "Custom date formatting function for input display.",
    },
    {
      prop: "clearable",
      type: "boolean",
      default: "true",
      description: "Shows a clear button when a date is selected.",
    },
    {
      prop: "autoClose",
      type: "boolean",
      default: "true",
      description: "Automatically closes the calendar popover upon day selection.",
    },
    {
      prop: "disabled",
      type: "boolean",
      default: "false",
      description: "Disables interaction with the date picker.",
    },
    {
      prop: "hint",
      type: "string",
      default: "-",
      description: "Optional helper text rendered below the input.",
    },
    {
      prop: "error",
      type: "string",
      default: "-",
      description: "Error message that styles the input with error borders.",
    },
  ];

  const today = new Date();
  const nextTwoWeeks = new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <h1
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          DatePicker
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          A Material UI-inspired date picker featuring an interactive calendar popover, quick month/year jumping, min/max range constraints, and multiple input variants.
        </p>
      </header>

      {/* 1. Basic Usage */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="w-full max-w-xs">
            <DatePicker
              label="Select Date"
              value={selectedDate}
              onChange={setSelectedDate}
              placeholder="MM/DD/YYYY"
              hint={
                selectedDate
                  ? `Selected: ${selectedDate.toDateString()}`
                  : "No date selected"
              }
            />
          </div>
        </ComponentDemo>
      </section>

      {/* 2. Variants */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Variants</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Supports Material-style <code>outlined</code>, <code>filled</code>, and <code>standard</code> variants.
        </p>
        <ComponentDemo code={variantsCode}>
          <div className="flex flex-col gap-6 w-full max-w-xs">
            <DatePicker
              label="Outlined (Default)"
              variant="outlined"
              value={variantDate}
              onChange={setVariantDate}
              placeholder="Pick a date"
            />
            <DatePicker
              label="Filled"
              variant="filled"
              value={variantDate}
              onChange={setVariantDate}
              placeholder="Pick a date"
            />
            <DatePicker
              label="Standard"
              variant="standard"
              value={variantDate}
              onChange={setVariantDate}
              placeholder="Pick a date"
            />
          </div>
        </ComponentDemo>
      </section>

      {/* 3. Min/Max Constraints */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Date Restrictions</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Disable dates outside a valid range with <code>minDate</code> and <code>maxDate</code>.
        </p>
        <ComponentDemo code={restrictionsCode}>
          <div className="w-full max-w-xs">
            <DatePicker
              label="Booking Window"
              minDate={today}
              maxDate={nextTwoWeeks}
              hint="Only dates within the next 14 days are selectable"
            />
          </div>
        </ComponentDemo>
      </section>

      {/* 4. Sizes */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Sizes</h2>
        <ComponentDemo code={sizesCode}>
          <div className="flex flex-col gap-5 w-full max-w-xs">
            <DatePicker label="Small (sm)" size="sm" placeholder="Small picker" />
            <DatePicker label="Medium (md)" size="md" placeholder="Medium picker" />
            <DatePicker label="Large (lg)" size="lg" placeholder="Large picker" />
          </div>
        </ComponentDemo>
      </section>

      {/* 5. API Reference */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default DatePickerPage;
