import { Carousel } from "@/components/Carousel";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const CarouselPage = () => {
  const basicUsageCode = `import { Carousel } from "@/components/Carousel";

<Carousel size="md">
  <div className="w-full h-full flex flex-col items-center justify-center bg-indigo-600 text-white p-8 text-center">
    <h3 className="text-2xl font-bold">Slide 1</h3>
    <p className="mt-2 text-indigo-100">Welcome to EaseUI Carousel</p>
  </div>
  <div className="w-full h-full flex flex-col items-center justify-center bg-purple-600 text-white p-8 text-center">
    <h3 className="text-2xl font-bold">Slide 2</h3>
    <p className="mt-2 text-purple-100">Supports slides, fade transitions, autoplay & more</p>
  </div>
  <div className="w-full h-full flex flex-col items-center justify-center bg-emerald-600 text-white p-8 text-center">
    <h3 className="text-2xl font-bold">Slide 3</h3>
    <p className="mt-2 text-emerald-100">Built-in light and dark mode styling</p>
  </div>
</Carousel>`;

  const autoPlayCode = `import { Carousel } from "@/components/Carousel";

<Carousel autoPlay autoPlayInterval={2500} indicatorType="bars" size="sm">
  <div className="w-full h-full flex items-center justify-center bg-rose-500 text-white font-semibold text-lg">
    Auto Slide 1
  </div>
  <div className="w-full h-full flex items-center justify-center bg-amber-500 text-white font-semibold text-lg">
    Auto Slide 2
  </div>
  <div className="w-full h-full flex items-center justify-center bg-teal-500 text-white font-semibold text-lg">
    Auto Slide 3
  </div>
</Carousel>`;

  const fadeEffectCode = `import { Carousel } from "@/components/Carousel";

<Carousel effect="fade" indicatorType="numbers" size="md">
  <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 text-white p-8 text-center">
    <h4 className="text-xl font-bold">Fade Slide A</h4>
    <p className="text-sm text-gray-400 mt-1">Cross-fades smoothly between items</p>
  </div>
  <div className="w-full h-full flex flex-col items-center justify-center bg-indigo-950 text-white p-8 text-center">
    <h4 className="text-xl font-bold">Fade Slide B</h4>
    <p className="text-sm text-indigo-300 mt-1">Number indicator at the bottom</p>
  </div>
</Carousel>`;

  const propsData = [
    {
      prop: "variant",
      type: `"default" | "outline" | "glass" | "flat"`,
      default: `"default"`,
      description: "Visual container style of the carousel.",
    },
    {
      prop: "size",
      type: `"sm" | "md" | "lg" | "auto"`,
      default: `"md"`,
      description: "Controls the fixed height of the carousel container.",
    },
    {
      prop: "effect",
      type: `"slide" | "fade"`,
      default: `"slide"`,
      description: "Transition animation between slides.",
    },
    {
      prop: "autoPlay",
      type: "boolean",
      default: "false",
      description: "Enables automatic cycling through slides.",
    },
    {
      prop: "autoPlayInterval",
      type: "number",
      default: "3000",
      description: "Delay in milliseconds between automatic slide transitions.",
    },
    {
      prop: "pauseOnHover",
      type: "boolean",
      default: "true",
      description: "Pauses autoplay when the user hovers over the carousel.",
    },
    {
      prop: "loop",
      type: "boolean",
      default: "true",
      description: "Whether to wrap around to the first slide after the last slide.",
    },
    {
      prop: "showArrows",
      type: "boolean",
      default: "true",
      description: "Shows previous / next navigation arrows.",
    },
    {
      prop: "showIndicators",
      type: "boolean",
      default: "true",
      description: "Shows pagination indicators at the bottom.",
    },
    {
      prop: "indicatorType",
      type: `"dots" | "bars" | "numbers"`,
      default: `"dots"`,
      description: "Style of the pagination indicator.",
    },
    {
      prop: "onSlideChange",
      type: "(currentIndex: number) => void",
      default: "-",
      description: "Callback fired whenever the active slide changes.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <h1
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Carousel
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          A touch-friendly, responsive carousel and slideshow component supporting slide and fade effects, autoplay, custom indicators, and keyboard navigation.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="w-full max-w-lg">
            <Carousel size="md">
              <div className="w-full h-full flex flex-col items-center justify-center bg-indigo-600 text-white p-8 text-center rounded-xl">
                <h3 className="text-2xl font-bold">Slide 1</h3>
                <p className="mt-2 text-indigo-100">Welcome to EaseUI Carousel</p>
              </div>
              <div className="w-full h-full flex flex-col items-center justify-center bg-purple-600 text-white p-8 text-center rounded-xl">
                <h3 className="text-2xl font-bold">Slide 2</h3>
                <p className="mt-2 text-purple-100">Supports slides, fade transitions, autoplay & more</p>
              </div>
              <div className="w-full h-full flex flex-col items-center justify-center bg-emerald-600 text-white p-8 text-center rounded-xl">
                <h3 className="text-2xl font-bold">Slide 3</h3>
                <p className="mt-2 text-emerald-100">Built-in light and dark mode styling</p>
              </div>
            </Carousel>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Autoplay & Bar Indicators</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Automatically cycles through slides every 2.5s and pauses on mouse hover.
        </p>
        <ComponentDemo code={autoPlayCode}>
          <div className="w-full max-w-lg">
            <Carousel autoPlay autoPlayInterval={2500} indicatorType="bars" size="sm">
              <div className="w-full h-full flex items-center justify-center bg-rose-500 text-white font-semibold text-lg rounded-xl">
                Auto Slide 1
              </div>
              <div className="w-full h-full flex items-center justify-center bg-amber-500 text-white font-semibold text-lg rounded-xl">
                Auto Slide 2
              </div>
              <div className="w-full h-full flex items-center justify-center bg-teal-500 text-white font-semibold text-lg rounded-xl">
                Auto Slide 3
              </div>
            </Carousel>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Fade Effect & Number Indicator</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Cross-fade transition between slides with a clean numerical counter.
        </p>
        <ComponentDemo code={fadeEffectCode}>
          <div className="w-full max-w-lg">
            <Carousel effect="fade" indicatorType="numbers" size="md">
              <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 text-white p-8 text-center rounded-xl">
                <h4 className="text-xl font-bold">Fade Slide A</h4>
                <p className="text-sm text-gray-400 mt-1">Cross-fades smoothly between items</p>
              </div>
              <div className="w-full h-full flex flex-col items-center justify-center bg-indigo-950 text-white p-8 text-center rounded-xl">
                <h4 className="text-xl font-bold">Fade Slide B</h4>
                <p className="text-sm text-indigo-300 mt-1">Number indicator at the bottom</p>
              </div>
            </Carousel>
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

export default CarouselPage;
