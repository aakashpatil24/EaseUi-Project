# Dev Ease UI

A typed React component library with accessible controls, theme-aware variants, and a Vite-powered documentation application.

## Installation

```sh
npm install dev-ease-ui
```

Import the generated stylesheet once in the consuming application:

```ts
import "dev-ease-ui/style.css";
```

Then import components from the package root:

```tsx
import { Button, DatePicker, Select, Slider } from "dev-ease-ui";

export function Example() {
  return <Button variant="primary">Continue</Button>;
}
```

React and React DOM 18 or newer are required peer dependencies.

## Components

The package exports buttons, cards, modals, input controls, navigation, carousel, tooltip, layout primitives, date picker, text field, select/multi-select, toggles, toggle groups, and sliders.

## Theme

Dark styles follow a `data-theme` attribute on the document root:

```ts
document.documentElement.dataset.theme = "dark";
```

Use `"light"` to return to the light theme.

## Development

- `npm run dev` starts the documentation app.
- `npm run typecheck` checks the application and component source.
- `npm run lint` runs ESLint.
- `npm run build` creates ESM, UMD/CommonJS-compatible, CSS, and declaration artifacts.
- `npm run check` runs all validation steps.

## License

MIT
