# Accessible Design System

Version 0.1.0. Status: stable components, MVP documentation.

This file is the plain-text design specification for the Accessible Design System. People and AI coding tools should read it before building interface code with this system. It describes the tokens and patterns implemented in `src/app/globals.css` and `src/components/`. If this file and the CSS disagree, treat the CSS custom properties as the source of truth and update this file in the same change.

Live demo: https://accessible-design-system.vercel.app
Source: https://github.com/Kellycypher98/accessible-design-system

## Design principles

1. Accessibility is behavior, not styling. Keyboard access, visible focus, labels, roles, and state come before decoration.
2. Keep chrome quiet. Use monochrome surfaces and hairline borders so content and examples carry the colour.
3. Reserve the indigo accent for actions, links, selected filter state, and the switch on state. Do not use it as a general decoration.
4. Prefer plain text navigation, generous whitespace, and one clear action per area.
5. Never communicate state by colour alone. Pair colour with text, shape, position, or a programmatic state.
6. Use native HTML behavior first. Add ARIA only where native semantics do not describe the pattern.

## Colour

Tokens are CSS custom properties prefixed with `--ads-color-`. Light theme is the default. Dark theme applies through `prefers-color-scheme: dark`, unless `data-theme="light"` is set, or explicitly through `data-theme="dark"` on the root element.

Contrast ratios have not yet been measured with an automated checker. Token pairs were chosen with WCAG body-text contrast as a design target, but do not present that target as a measured result.

| Token | Light | Dark | Usage |
| --- | --- | --- | --- |
| `--ads-color-bg` | `#fafafa` | `#09090b` | Page background and reading surface |
| `--ads-color-surface` | `#f4f4f5` | `#141416` | Quiet panels, chips, tab list background |
| `--ads-color-surface-raised` | `#ffffff` | `#18181b` | Cards, previews, inputs, dialogs |
| `--ads-color-surface-sunken` | `#e4e4e7` | `#27272a` | Switch off track and recessed areas |
| `--ads-color-text` | `#09090b` | `#fafafa` | Headings and body text |
| `--ads-color-text-muted` | `#52525b` | `#a1a1aa` | Descriptions, metadata, secondary text |
| `--ads-color-border` | `#e4e4e7` | `#27272a` | Hairline borders and dividers |
| `--ads-color-border-strong` | `#a1a1aa` | `#52525b` | Input borders and stronger boundaries |
| `--ads-color-primary` | `#4f46e5` | `#818cf8` | Primary actions, links, selected filters |
| `--ads-color-primary-hover` | `#4338ca` | `#a5b4fc` | Primary action hover |
| `--ads-color-primary-soft` | `#eef2ff` | `#1e1b4b` | Focus halo and quiet primary tint |
| `--ads-color-on-primary` | `#ffffff` | `#09090b` | Text and icons on primary |
| `--ads-color-accent` | `#4f46e5` | `#818cf8` | Alias for the same restrained accent |
| `--ads-color-danger` | `#b42318` | `#fda29b` | Destructive actions and error boundaries |
| `--ads-color-danger-hover` | `#912018` | `#fecdc2` | Destructive action hover |
| `--ads-color-on-danger` | `#ffffff` | `#450a0a` | Text on danger |
| `--ads-color-success-bg` | `#e2f4e7` | `#0f3120` | Success alert and badge background |
| `--ads-color-success-text` | `#14532d` | `#a7e8bd` | Success text |
| `--ads-color-success-dot` | `#1a7f43` | `#4ade80` | Success marker |
| `--ads-color-warning-bg` | `#fdf0c9` | `#3a2a07` | Warning alert and badge background |
| `--ads-color-warning-text` | `#6b3d07` | `#fde68a` | Warning text |
| `--ads-color-warning-dot` | `#b54708` | `#fbbf24` | Warning marker |
| `--ads-color-danger-bg` | `#fde6e3` | `#421a14` | Danger alert, badge, and field error background |
| `--ads-color-danger-text` | `#7a271a` | `#fecdc2` | Danger text |
| `--ads-color-danger-dot` | `#c4320a` | `#fda29b` | Danger marker |
| `--ads-color-info-bg` | `#eef2ff` | `#1e1b4b` | Info alert and badge background |
| `--ads-color-info-text` | `#312e81` | `#c7d2fe` | Info text |
| `--ads-color-info-dot` | `#4f46e5` | `#818cf8` | Info marker |
| `--ads-color-focus` | `#b45309` | `#fbbf24` | Keyboard focus outline |
| `--ads-color-code-bg` | `#18181b` | `#000000` | Code surface |
| `--ads-color-code-text` | `#e4e4e7` | `#e4e4e7` | Code text |
| `--ads-color-preview-dot` | `#e4e4e7` | `#27272a` | Reserved preview texture token |

### Colour rules

- Do use `--ads-color-bg` for the page and `--ads-color-surface-raised` for cards.
- Do separate cards and sections with a 1px `--ads-color-border` hairline before adding shadow.
- Do keep headings and body copy in `--ads-color-text`; use muted text only for supporting information.
- Do not add gradients, glows, or decorative colour washes to chrome.
- Do not use status colour without a text label.
- Do not place muted text on a tinted status background unless the pair has been checked.

## Typography

No web font is loaded. The system font stack keeps the demo fast and avoids a runtime dependency.

| Token or style | Value | Usage |
| --- | --- | --- |
| `--ads-font-family` | `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` | Interface and body text |
| `--ads-font-mono` | `ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace` | File names, token names, keyboard keys, metadata |
| `--ads-font-size-xs` | `0.75rem` | Kickers, token values, compact metadata |
| `--ads-font-size-sm` | `0.875rem` | Hints, captions, secondary controls |
| `--ads-font-size-md` | `1rem` | Body text and default controls |
| `--ads-font-size-lg` | `1.125rem` | Section descriptions and large buttons |
| `--ads-font-size-xl` | `1.5rem` | Component names and dialog title |
| `--ads-font-size-2xl` | `2rem` | Documentation section headings |
| `--ads-line-height` | `1.55` | Body line height |
| Hero headline | `clamp(2.75rem, 7vw, 4.75rem)`, weight 800, line height 0.98, letter spacing -0.055em | Showcase only |
| Section heading | `2rem`, weight 700 by browser heading style, line height 1.15, letter spacing -0.04em | Documentation sections |

### Typography rules

- Do use extra-bold, tight-tracked display type only for the page hero.
- Do keep section headers plain, with a small mono kicker and a gray descriptor.
- Do use monospace for file names such as `DESIGN.md`, token names, and keyboard keys.
- Do not use all caps for body copy or long labels.
- Do not reduce essential text below `0.875rem`.

## Spacing

Spacing tokens use a 4px base unit.

| Token | Value |
| --- | --- |
| `--ads-space-1` | `0.25rem` |
| `--ads-space-2` | `0.5rem` |
| `--ads-space-3` | `0.75rem` |
| `--ads-space-4` | `1rem` |
| `--ads-space-5` | `1.25rem` |
| `--ads-space-6` | `1.5rem` |
| `--ads-space-8` | `2rem` |
| `--ads-space-10` | `2.5rem` |
| `--ads-space-12` | `3rem` |
| `--ads-space-16` | `4rem` |

Use `--ads-space-4` for ordinary gaps, `--ads-space-6` for card padding, `--ads-space-8` for preview padding on desktop, and `--ads-space-16` between major documentation sections. Reduce preview padding to `--ads-space-5` on small screens.

## Radius

| Token | Value | Usage |
| --- | --- | --- |
| `--ads-radius-sm` | `0.375rem` | Tabs, file chips, small controls |
| `--ads-radius-md` | `0.5rem` | Buttons, inputs, search, swatches |
| `--ads-radius-lg` | `0.75rem` | Cards, previews, alerts, dialogs |
| `--ads-radius-xl` | `1rem` | Reserved for larger surfaces |
| `--ads-radius-pill` | `999px` | Badges, filter pills, switch track, palette strips |

Do not make every surface a pill. Pills are for compact status and filter controls.

## Elevation and motion

| Token | Light | Dark | Usage |
| --- | --- | --- | --- |
| `--ads-shadow-sm` | `0 1px 2px rgb(9 9 11 / 0.04)` | `none` | Selected tab and very light separation |
| `--ads-shadow-md` | `0 8px 24px rgb(9 9 11 / 0.07)` | `0 8px 24px rgb(0 0 0 / 0.28)` | Reserved raised surfaces |
| `--ads-shadow-lg` | `0 20px 48px rgb(9 9 11 / 0.12)` | `0 20px 48px rgb(0 0 0 / 0.42)` | Dialog only |

Most cards and previews have no shadow. Their boundary is the hairline border.

`--ads-transition` is `160ms ease`. Motion must never carry information. Under `prefers-reduced-motion: reduce`, animation and transition durations are effectively disabled and smooth scrolling is turned off. The loading spinner also stops rotating under reduced motion, while its text label remains.

## Focus

- `--ads-focus-ring`: `3px solid var(--ads-color-focus)`.
- `--ads-focus-offset`: `2px`.
- Apply the ring on `:focus-visible` everywhere.
- Text inputs and the component search use a primary border plus a 4px `--ads-color-primary-soft` halo on focus. Error inputs use `--ads-color-danger-bg` for that halo.
- Never remove a focus indicator without an equally visible replacement.
- In forced colours mode, focus uses the system `Highlight` colour.

## Layout patterns

### Documentation page

- Sticky header, 4rem high on desktop and 3.75rem on small screens.
- Plain brand text with a small monochrome mark, System/Light/Dark theme toggle, and a GitHub link.
- Desktop shell maximum width 80rem, with a 13.5rem sidebar and a flexible content column.
- Sidebar navigation is plain text. On narrower screens it becomes a sticky horizontal chip row.
- Content sections use generous vertical spacing and a maximum readable measure for descriptions.
- Mobile layouts must not overflow horizontally. The component grid and DESIGN.md steps collapse to one column at 48rem and below.

### Component index

- Start with a labelled search input. Search matches component name, category, status, description, and tags.
- Category filters are real toggle buttons with `aria-pressed`.
- Announce the result count politely with `aria-live="polite"`.
- Each result card links to the component section and shows category, Stable status, a short description, up to three mono tag pills, and a thin palette strip.
- If nothing matches, show an empty state with a real button that clears search and filters.
- Do not hide actions behind hover. Links and controls must be visible and reachable by touch and keyboard.

### Palette strip

Use a thin segmented strip to summarize a component or foundation palette. It is decorative, so mark it `aria-hidden="true"` and provide the same information as labelled swatches nearby. Keep the strip 0.5rem high on cards and 0.75rem high in foundations.

## Components

### Button

Props: `variant` (`primary`, `secondary`, `ghost`, `danger`), `size` (`sm`, `md`, `lg`), `loading`, `loadingLabel`, plus native button attributes. Default type is `button`.

- Small: minimum height 2.25rem, horizontal padding `--ads-space-4`, small text.
- Medium: minimum height 2.75rem, horizontal padding `--ads-space-5`.
- Large: minimum height 3.25rem, horizontal padding `--ads-space-8`, large text.
- Radius is `--ads-radius-md`, not a pill.
- Primary is solid `--ads-color-primary`; hover uses `--ads-color-primary-hover`.
- Secondary is a raised surface with a strong hairline border.
- Ghost is transparent with primary text and a soft primary hover background.
- Danger is solid `--ads-color-danger`.
- Loading shows a decorative spinner and readable loading label, sets `aria-busy`, and disables activation.
- Disabled uses the native `disabled` attribute and reduced opacity.
- Use one primary action per area where practical.

### TextField

Props: required `label`, optional `hint`, `error`, `id`, plus native input attributes except `id` is handled by the component.

- Maximum width 28rem.
- Label is linked with `htmlFor`.
- Hint and error are linked through `aria-describedby`.
- Error sets `aria-invalid="true"` and explains how to fix the problem.
- Required shows a visible marker and sets `aria-required`.
- Input minimum height is 3rem, padding is `--ads-space-3` by `--ads-space-4`, radius is `--ads-radius-md`.
- Do not use placeholder text as the label.

### Switch

Props: `label`, optional `description`, `checked`, `onChange`, `disabled`, optional `id`.

- Rendered as a real button with `role="switch"` and `aria-checked`.
- Track is 3.5rem by 2rem. Thumb is 1.375rem and moves 1.5rem when checked.
- On state is solid primary. Off state uses the sunken surface and a strong border.
- Description is linked with `aria-describedby`.
- Use a switch only for a setting that takes effect immediately. Use a checkbox pattern for form choices that need submission, when that component exists.

### Alert

Props: `tone` (`info`, `success`, `warning`, `danger`), required `title`, optional children.

- Warning and danger use `role="alert"`.
- Info and success use `role="status"`.
- Padding is `--ads-space-4` by `--ads-space-5`; maximum width is 38rem; radius is `--ads-radius-lg`.
- The icon disc is decorative and hidden from assistive technology.
- The title carries the meaning. Do not rely on tone colour alone.
- Reserve assertive alerts for warnings and errors that need attention.

### Badge

Props: `tone` (`neutral`, `success`, `warning`, `danger`, `info`), children, plus native span attributes.

- Minimum height is 1.875rem, horizontal padding is `--ads-space-3`, radius is pill.
- A small status dot reinforces the text.
- Badge text must name the status in words, for example Published or Needs review.
- Do not use a badge as a button or link.

### Card

Props: optional `title`, `headingLevel` (`2`, `3`, or `4`, default `3`), children, optional `footer`, plus native section attributes.

- Maximum width is 30rem in the component style.
- Padding is `--ads-space-6`; radius is `--ads-radius-lg`; border is a hairline.
- Hover changes border strength only. Do not lift the card.
- Choose the heading level to preserve the page outline.
- Footer is separated by a hairline and may contain actions and status.

### Tabs

Props: required `label`, `items` with `id`, `label`, and `content`, optional `defaultSelectedId`.

- Follows the WAI-ARIA tabs pattern with automatic activation.
- One tab is in the tab order through roving `tabIndex`.
- ArrowLeft and ArrowRight move with wrap-around. Home and End jump to the ends.
- Tabs expose `aria-selected` and `aria-controls`. Panels expose `role="tabpanel"` and `aria-labelledby`.
- Tab minimum height is 2.75rem. The list is a quiet surface with hairline border and medium radius.
- Selected tab is a raised surface with border and small shadow, not a colour-only change.
- Panel padding is `--ads-space-6`, radius is `--ads-radius-lg`, and the panel is keyboard focusable.

### Dialog

Props: `open`, required `title`, optional `description`, `onClose`, optional children and footer.

- Built on native `<dialog>` with `showModal()`.
- Width is `min(30rem, calc(100vw - 2rem))`; padding is `--ads-space-8` on desktop and `--ads-space-6` on small screens.
- Radius is `--ads-radius-lg`; dialog is the main surface that uses `--ads-shadow-lg`.
- Title and description are linked with `aria-labelledby` and `aria-describedby`.
- Esc closes through native cancel handling. Focus returns to the opener on close.
- Footer actions align to the end on desktop and share the row on small screens.
- Use dialog for confirmation or a focused task, not for ordinary navigation.

## Accessibility rules

- Every interactive element must be reachable and operable by keyboard.
- Keep a skip link as the first focusable element on documentation pages.
- Give every control an accessible name. Icon-only links need an `aria-label`.
- Expose state programmatically: `aria-pressed`, `aria-checked`, `aria-selected`, `aria-invalid`, and `aria-busy` where they apply.
- Associate hints, descriptions, and errors with the control they describe.
- Keep heading levels in logical order.
- Make medium buttons, inputs, search, filters, and tabs at least 44px tall where practical. Small buttons are 36px and are for dense contexts.
- Respect `prefers-reduced-motion`.
- Support forced colours with system colour boundaries and states.
- Test ARIA wiring and keyboard behavior. Do not claim screen reader testing unless it has actually been done.
- Do not claim measured contrast ratios until an automated or manual measurement has been recorded.

## Do and do not

### Do

- Do start from tokens, then component patterns, then page-specific layout.
- Do use white or raised surfaces on a neutral background.
- Do use hairline borders and whitespace before shadows.
- Do show status and version metadata in plain text.
- Do include a labelled search and real filter buttons in a component index.
- Do keep examples visible without hover.
- Do update this file when tokens or component patterns change.

### Do not

- Do not copy another product's branding, copy, or layout verbatim.
- Do not add gradients, glows, or neon effects to chrome.
- Do not use dark-only low-contrast gray text.
- Do not clip filter pills or hide overflow actions.
- Do not use colour, icon, or position as the only signal.
- Do not invent contrast ratios, test results, or screen reader coverage.
- Do not load runtime fonts, images, or styling libraries for this system.

## Verification

Run these commands before publishing changes:

```bash
npm test
npm run typecheck
npm run build
```

The current suite has 16 tests: 13 component and keyboard behavior tests plus 3 component index filtering tests.
