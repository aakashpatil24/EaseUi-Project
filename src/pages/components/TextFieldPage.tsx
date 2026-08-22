import { useState } from "react";
import { TextField } from "@/components/TextField";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Key, Link2, Search, Mail } from "lucide-react";

const TextFieldPage = () => {
  const [apiKey] = useState(
    "example_api_key_not_a_real_credential_1234567890",
  );
  const [contractAddress] = useState(
    "0x71C8451376372719e7747202e32e500F0F27464B",
  );
  const [shareLink] = useState(
    "https://easeui.dev/docs/components/textfield?ref=dashboard_v2_analytics_track_id_99018471",
  );
  const [name, setName] = useState("Alex Johnson");

  const basicUsageCode = `import { TextField } from "@/components/TextField";

<TextField
  label="Full Name"
  placeholder="Enter your name"
  hint="Used for account verification"
/>`;

  const copyableCode = `import { TextField } from "@/components/TextField";

<TextField
  label="Invite Code"
  value="EASEUI-SUMMER-2026-VIP"
  copyable
  readOnly
/>`;

  const truncatedCode = `import { TextField } from "@/components/TextField";

{/* End Ellipsis */}
<TextField
  label="Long Webhook URL"
  value="https://easeui.dev/api/v1/webhooks/incoming_events_stream_listener_prod_994182"
  truncate="end"
  readOnly
/>

{/* Middle Truncation (0x1234...5678) */}
<TextField
  label="Wallet Address"
  value="0x71C8451376372719e7747202e32e500F0F27464B"
  truncate="middle"
  truncateChars={{ start: 6, end: 4 }}
  readOnly
/>`;

  const truncatedCopyCode = `import { TextField } from "@/components/TextField";

{/* Displays a shortened value while Copy uses the FULL demo value. */}
<TextField
  label="Secret API Key"
  value="example_api_key_not_a_real_credential_1234567890"
  truncate="middle"
  truncateChars={{ start: 8, end: 4 }}
  copyable
  readOnly
  prefix={<Key size={16} />}
/>

{/* Displays shortened share link with custom copy handler */}
<TextField
  label="Project URL"
  value="https://easeui.dev/docs/components/textfield?ref=dashboard_v2_analytics_track_id_99018471"
  truncate="end"
  copyable={{
    onCopy: (text) => console.log("Copied full URL:", text),
  }}
  readOnly
  prefix={<Link2 size={16} />}
/>`;

  const variantsCode = `import { TextField } from "@/components/TextField";

<div className="flex flex-col gap-5 w-full max-w-sm">
  <TextField label="Outlined (Default)" variant="outlined" placeholder="Outlined field" />
  <TextField label="Filled" variant="filled" placeholder="Filled field" />
  <TextField label="Standard" variant="standard" placeholder="Standard underlined" />
  <TextField label="Soft" variant="soft" placeholder="Soft background field" />
</div>`;

  const adornmentsCode = `import { TextField } from "@/components/TextField";
import { Search, Mail } from "lucide-react";

<TextField
  label="Search query"
  prefix={<Search size={16} />}
  clearable
  placeholder="Search anything..."
/>

<TextField
  label="Email Address"
  prefix={<Mail size={16} />}
  suffix="@easeui.dev"
  placeholder="username"
/>`;

  const propsData = [
    {
      prop: "copyable",
      type: "boolean | CopyableConfig",
      default: "false",
      description:
        "Renders a copy-to-clipboard button with visual checkmark feedback.",
    },
    {
      prop: "truncate",
      type: `"none" | "end" | "middle" | "start" | boolean`,
      default: `"none"`,
      description:
        "Shortens long strings for clean visual presentation. Middle mode renders e.g. 0x123...456.",
    },
    {
      prop: "truncateChars",
      type: "{ start?: number; end?: number }",
      default: "{ start: 6, end: 4 }",
      description:
        "Customizes character count before and after ellipsis in truncate='middle' mode.",
    },
    {
      prop: "variant",
      type: `"outlined" | "filled" | "standard" | "soft"`,
      default: `"outlined"`,
      description: "Visual container and border style of the text field.",
    },
    {
      prop: "size",
      type: `"sm" | "md" | "lg"`,
      default: `"md"`,
      description: "Controls the input padding, height, and font size.",
    },
    {
      prop: "prefix",
      type: "React.ReactNode",
      default: "-",
      description: "Leading icon, badge, or text placed inside the field.",
    },
    {
      prop: "suffix",
      type: "React.ReactNode",
      default: "-",
      description:
        "Trailing icon, unit label, or text placed inside the field.",
    },
    {
      prop: "clearable",
      type: "boolean",
      default: "false",
      description: "Shows a clear (X) button when the field has text.",
    },
    {
      prop: "label",
      type: "string",
      default: "-",
      description: "Top label text rendered above the field.",
    },
    {
      prop: "hint",
      type: "string",
      default: "-",
      description: "Helper text rendered below the field.",
    },
    {
      prop: "error",
      type: "string",
      default: "-",
      description: "Error message that styles the field with error borders.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <h1
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          TextField
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          A flexible input component with built-in copy-to-clipboard, middle and
          end string truncation, prefixes, suffixes, clear button, and multiple
          surface variants.
        </p>
      </header>

      {/* 1. Basic Usage */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="w-full max-w-sm">
            <TextField
              label="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              hint="Used for account verification"
            />
          </div>
        </ComponentDemo>
      </section>

      {/* 2. Copyable Variant */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Copy Button</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Add <code>copyable</code> to render a one-click copy button with
          temporary checkmark feedback.
        </p>
        <ComponentDemo code={copyableCode}>
          <div className="w-full max-w-sm">
            <TextField
              label="Invite Code"
              value="EASEUI-SUMMER-2026-VIP"
              copyable
              readOnly
            />
          </div>
        </ComponentDemo>
      </section>

      {/* 3. Truncated Text */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Truncated Display</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Use <code>truncate="end"</code> for standard CSS ellipsis or{" "}
          <code>truncate="middle"</code> for crypto addresses, hashes, and long
          tokens.
        </p>
        <ComponentDemo code={truncatedCode}>
          <div className="flex flex-col gap-5 w-full max-w-sm">
            <TextField
              label="Long Webhook URL (End Ellipsis)"
              value="https://easeui.dev/api/v1/webhooks/incoming_events_stream_listener_prod_994182"
              truncate="end"
              readOnly
            />
            <TextField
              label="Wallet Address (Middle Truncation)"
              value={contractAddress}
              truncate="middle"
              truncateChars={{ start: 6, end: 4 }}
              readOnly
            />
          </div>
        </ComponentDemo>
      </section>

      {/* 4. Truncated Copy (Both combined) */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Truncated Copy</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Combines middle/end truncation for a clean visual layout while copying
          the <strong>full, unmodified value</strong> to the clipboard on click.
        </p>
        <ComponentDemo code={truncatedCopyCode}>
          <div className="flex flex-col gap-5 w-full max-w-sm">
            <TextField
              label="Secret API Key"
              value={apiKey}
              truncate="middle"
              truncateChars={{ start: 8, end: 4 }}
              copyable
              readOnly
              prefix={<Key size={16} />}
            />

            <TextField
              label="Project Share URL"
              value={shareLink}
              truncate="end"
              copyable
              readOnly
              prefix={<Link2 size={16} />}
            />
          </div>
        </ComponentDemo>
      </section>

      {/* 5. Variants */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Variants</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Choose between <code>outlined</code>, <code>filled</code>,{" "}
          <code>standard</code>, and <code>soft</code>.
        </p>
        <ComponentDemo code={variantsCode}>
          <div className="flex flex-col gap-5 w-full max-w-sm">
            <TextField
              label="Outlined"
              variant="outlined"
              placeholder="Outlined field"
            />
            <TextField
              label="Filled"
              variant="filled"
              placeholder="Filled field"
            />
            <TextField
              label="Standard"
              variant="standard"
              placeholder="Standard underlined"
            />
            <TextField
              label="Soft"
              variant="soft"
              placeholder="Soft background field"
            />
          </div>
        </ComponentDemo>
      </section>

      {/* 6. Prefixes, Suffixes & Clearable */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          Prefixes, Suffixes & Clearable
        </h2>
        <ComponentDemo code={adornmentsCode}>
          <div className="flex flex-col gap-5 w-full max-w-sm">
            <TextField
              label="Search Query"
              prefix={<Search size={16} />}
              clearable
              defaultValue="Component library react"
            />
            <TextField
              label="Email Address"
              prefix={<Mail size={16} />}
              suffix="@easeui.dev"
              placeholder="username"
            />
          </div>
        </ComponentDemo>
      </section>

      {/* 7. API Reference */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default TextFieldPage;
