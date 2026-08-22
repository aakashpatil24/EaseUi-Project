import { Container, Grid, GridItem, Flex, Stack } from "@/components/Layout";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const LayoutPage = () => {
  const containerCode = `import { Container } from "@/components/Layout";

<Container size="md" className="bg-indigo-50 dark:bg-indigo-950/40 p-6 rounded-xl border border-indigo-200 dark:border-indigo-800 text-center">
  <p className="font-semibold text-indigo-700 dark:text-indigo-300">Centered Max-Width Container (md)</p>
</Container>`;

  const gridCode = `import { Grid, GridItem } from "@/components/Layout";

<Grid cols={3} gap="md">
  <GridItem colSpan={2} className="p-4 bg-indigo-500 text-white rounded-lg font-medium text-center">
    Span 2 Cols
  </GridItem>
  <GridItem colSpan={1} className="p-4 bg-purple-500 text-white rounded-lg font-medium text-center">
    Span 1 Col
  </GridItem>
  <GridItem colSpan={1} className="p-4 bg-emerald-500 text-white rounded-lg font-medium text-center">
    Item 3
  </GridItem>
  <GridItem colSpan={1} className="p-4 bg-amber-500 text-white rounded-lg font-medium text-center">
    Item 4
  </GridItem>
  <GridItem colSpan={1} className="p-4 bg-rose-500 text-white rounded-lg font-medium text-center">
    Item 5
  </GridItem>
</Grid>`;

  const flexCode = `import { Flex } from "@/components/Layout";

<Flex justify="between" align="center" gap="md" className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg w-full">
  <span className="font-medium">Left Brand</span>
  <Flex gap="sm">
    <span className="px-3 py-1 bg-white dark:bg-gray-700 rounded text-sm shadow-xs">Item 1</span>
    <span className="px-3 py-1 bg-white dark:bg-gray-700 rounded text-sm shadow-xs">Item 2</span>
  </Flex>
</Flex>`;

  const stackCode = `import { Stack } from "@/components/Layout";

<Stack gap="sm" divider className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
  <div className="py-2">First Item</div>
  <div className="py-2">Second Item (with divider)</div>
  <div className="py-2">Third Item (with divider)</div>
</Stack>`;

  const propsData = [
    {
      prop: "Container.size",
      type: `"sm" | "md" | "lg" | "xl" | "2xl" | "full" | "fluid"`,
      default: `"xl"`,
      description:
        "Controls the maximum width constraint and horizontal padding.",
    },
    {
      prop: "Grid.cols",
      type: `1 | 2 | 3 | 4 | 5 | 6 | 12`,
      default: `3`,
      description: "Number of responsive grid columns.",
    },
    {
      prop: "Grid.gap",
      type: `"none" | "sm" | "md" | "lg" | "xl"`,
      default: `"md"`,
      description: "Spacing between grid cells.",
    },
    {
      prop: "GridItem.colSpan",
      type: `1 | 2 | 3 | 4 | 6 | 12 | "full"`,
      default: `1`,
      description: "Number of columns this item spans.",
    },
    {
      prop: "Flex.direction",
      type: `"row" | "rowReverse" | "col" | "colReverse"`,
      default: `"row"`,
      description: "Flexbox flow direction.",
    },
    {
      prop: "Flex.align",
      type: `"start" | "center" | "end" | "baseline" | "stretch"`,
      default: `"center"`,
      description: "Cross-axis alignment (align-items).",
    },
    {
      prop: "Flex.justify",
      type: `"start" | "center" | "end" | "between" | "around" | "evenly"`,
      default: `"start"`,
      description: "Main-axis distribution (justify-content).",
    },
    {
      prop: "Stack.divider",
      type: "boolean",
      default: "false",
      description:
        "Draws a separator line between consecutive stacked children.",
    },
    {
      prop: "Section.variant",
      type: `"default" | "muted" | "card" | "primary" | "dark"`,
      default: `"default"`,
      description: "Surface background style for page sections.",
    },
    {
      prop: "Section.spacing",
      type: `"none" | "sm" | "md" | "lg" | "xl"`,
      default: `"md"`,
      description: "Vertical padding applied to the section.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <h1
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Layout
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Flexible layout primitives including Container, Grid, Flex, Stack, and
          Section to build consistent responsive page structures.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Container</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Centers your content horizontally with standard responsive padding and
          max-width constraints.
        </p>
        <ComponentDemo code={containerCode}>
          <div className="w-full">
            <Container
              size="md"
              className="bg-indigo-50 dark:bg-indigo-950/40 p-6 rounded-xl border border-indigo-200 dark:border-indigo-800 text-center"
            >
              <p className="font-semibold text-indigo-700 dark:text-indigo-300">
                Centered Max-Width Container (md)
              </p>
            </Container>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Grid & GridItem</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Configurable CSS grid layout with column counts and responsive column
          spans.
        </p>
        <ComponentDemo code={gridCode}>
          <div className="w-full">
            <Grid cols={3} gap="md">
              <GridItem
                colSpan={2}
                className="p-4 bg-indigo-500 text-white rounded-lg font-medium text-center"
              >
                Span 2 Cols
              </GridItem>
              <GridItem
                colSpan={1}
                className="p-4 bg-purple-500 text-white rounded-lg font-medium text-center"
              >
                Span 1 Col
              </GridItem>
              <GridItem
                colSpan={1}
                className="p-4 bg-emerald-500 text-white rounded-lg font-medium text-center"
              >
                Item 3
              </GridItem>
              <GridItem
                colSpan={1}
                className="p-4 bg-amber-500 text-white rounded-lg font-medium text-center"
              >
                Item 4
              </GridItem>
              <GridItem
                colSpan={1}
                className="p-4 bg-rose-500 text-white rounded-lg font-medium text-center"
              >
                Item 5
              </GridItem>
            </Grid>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Flex & Stack</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Flexbox alignment primitives with customizable gaps, direction, and
          dividers.
        </p>
        <div className="flex flex-col gap-8">
          <ComponentDemo code={flexCode}>
            <div className="w-full">
              <Flex
                justify="between"
                align="center"
                gap="md"
                className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg w-full"
              >
                <span className="font-medium">Left Brand</span>
                <Flex gap="sm">
                  <span className="px-3 py-1 bg-white dark:bg-gray-700 rounded text-sm shadow-xs">
                    Item 1
                  </span>
                  <span className="px-3 py-1 bg-white dark:bg-gray-700 rounded text-sm shadow-xs">
                    Item 2
                  </span>
                </Flex>
              </Flex>
            </div>
          </ComponentDemo>

          <ComponentDemo code={stackCode}>
            <div className="w-full">
              <Stack
                gap="sm"
                divider
                className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4"
              >
                <div className="py-2">First Item</div>
                <div className="py-2">Second Item (with divider)</div>
                <div className="py-2">Third Item (with divider)</div>
              </Stack>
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

export default LayoutPage;
