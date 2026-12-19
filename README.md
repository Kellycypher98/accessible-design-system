# Accessible Design System

[![CI](https://github.com/Kellycypher98/accessible-design-system/actions/workflows/ci.yml/badge.svg)](https://github.com/Kellycypher98/accessible-design-system/actions/workflows/ci.yml)

A small React component library and showcase built around one rule: accessibility is behavior, not styling. Every component is keyboard operable, has a visible focus indicator, and wires its labels and states to assistive technology correctly.

Built with Next.js, React, and TypeScript. Design tokens are plain CSS custom properties, so there is no styling runtime and no dependency beyond React.

**Live demo:** https://accessible-design-system.vercel.app

The showcase is a quiet documentation site with a sticky header, sidebar navigation, a searchable component index, a foundations section (colour, spacing, radius, and typography tokens), and one section per component with a live preview and accessibility notes. Chrome is monochrome with hairline borders and one indigo accent reserved for actions and links, in light and dark themes.

## DESIGN.md

[`DESIGN.md`](DESIGN.md) is a plain-text design specification in the project root. It records the colour, typography, spacing, radius, elevation, component, and accessibility rules implemented here, so a person or an AI coding tool can follow the system without guessing. Download or copy it, drop it in a project root, and point the tool at it before building interface code. Token values in `src/app/globals.css` remain the source of truth if the two ever disagree.

## Components

| Component | What it does | Accessibility behavior |
| --- | --- | --- |
| `Button` | Primary, secondary, ghost, and danger variants in three sizes | Native button element. Loading state sets `aria-busy`, swaps in a readable loading label, and blocks activation. Disabled uses the native attribute. |
| `TextField` | Label, optional hint, optional error | Label linked with `htmlFor`. Hint and error are wired through `aria-describedby`. Error sets `aria-invalid`. Required sets `aria-required` and a visible marker. |
| `Card` | Titled surface with optional footer | Title heading level is configurable (h2 to h4) so pages keep a logical outline. |
| `Badge` | Status pill in five tones | The visible text is the status. Colour only reinforces it, never carries it alone. |
| `Alert` | Info, success, warning, and danger messages | Warning and danger use `role="alert"`. Info and success use `role="status"` so they announce politely without interrupting. |
| `Switch` | On/off toggle with label and description | A real button with `role="switch"` and `aria-checked`, so Space and Enter work natively. Description is linked with `aria-describedby`. |
| `Tabs` | Tab list with panels | WAI-ARIA tabs pattern with automatic activation: roving tabindex, ArrowLeft and ArrowRight with wrap-around, Home and End, `aria-selected`, `aria-controls`, and `aria-labelledby` on panels. |
| `Dialog` | Modal dialog with title, description, and footer | Native `<dialog>` with `showModal()`, so the browser provides the focus trap, inert background, and Esc handling. Labelled and described by its heading and text. Focus returns to the opener on close. |

## Design tokens

Tokens live in `src/app/globals.css` as CSS custom properties:

- Colour tokens for background, surface, text, muted text, border, primary, danger, and status tones, plus a focus colour.
- Light theme by default, dark theme from `prefers-color-scheme`, and an explicit override through `data-theme="light"` or `data-theme="dark"` on the root element. The showcase has a System, Light, Dark toggle that sets this.
- Spacing scale, border radius scale, font sizes, and line height.
- One focus style everywhere: a 3px outline with offset on `:focus-visible`. It is never removed without a replacement.

Components only consume tokens, so retheming is a token change, not a component rewrite.

## Accessibility decisions and WCAG notes

- **Keyboard first (WCAG 2.1.1, 2.4.7).** Every interactive element is a native button or input. Tabs add the full arrow key pattern. A skip link is the first focusable element on the page.
- **Name, role, value (WCAG 4.1.2).** State is exposed programmatically: `aria-checked` on the switch, `aria-selected` on tabs, `aria-invalid` and `aria-busy` where they apply. Tests assert this wiring directly.
- **Labels and instructions (WCAG 3.3.2, 1.3.1).** Form hints and errors are programmatically associated, not just placed nearby. Error text says how to fix the problem.
- **Use of colour (WCAG 1.4.1).** Badges and alerts carry meaning in their text. Selected tabs also get a raised surface and border change, not only a colour change.
- **Contrast (WCAG 1.4.3).** Token pairs were chosen for at least 4.5:1 body text contrast in both themes. This has not yet been verified with an automated contrast checker, so treat it as a design target, not a measured claim.
- **Target size (WCAG 2.5.8).** Medium buttons, inputs, and tabs are at least 44px tall. Small buttons are 32px and are meant for dense toolbars.
- **Motion (WCAG 2.3.3).** `prefers-reduced-motion` disables animation and transitions, including the loading spinner rotation.
- **Forced colours.** A `forced-colors: active` block keeps borders, the switch state, the selected tab, and focus visible with system colours for Windows High Contrast users.
- **Live regions.** Assertive announcements are reserved for warnings and errors. Routine success uses a polite status region.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000 and tab through the showcase. Try the tabs with arrow keys, open the dialog and press Esc, and submit the email field empty to see the error wiring.

## Verify

```bash
npm test           # Vitest + Testing Library, jsdom
npm run typecheck  # tsc --noEmit
npm run build      # Next.js production build
```

The 16-test suite covers accessible names, component index search and category filtering, loading and disabled button behavior, label/hint/error wiring, alert roles, switch toggling and disabled state, the tabs keyboard logic and component behavior (roving tabindex, arrow/Home/End movement, focus following selection), and dialog labelling.

CI runs the same three commands on every push and pull request (`.github/workflows/ci.yml`).

## Honest limitations

- This is an MVP. It is not published to npm; the showcase above is the live demo.
- Components are demonstrated in a showcase page, not in Storybook, and there is no visual regression testing.
- Contrast ratios are chosen by design, not yet measured with an automated checker such as axe. Screen reader testing (NVDA, VoiceOver) has not been done yet; tests verify the ARIA wiring in jsdom, which is not the same thing.
- The dialog relies on native `<dialog>` support, which is broadly available in current browsers but has no fallback for very old ones.
- No Select, Combobox, Tooltip, or data table yet. Those are the hardest patterns and deserve the same test-first treatment rather than a rushed version.

## Next steps

1. Add axe checks to the test suite and fix anything they surface.
2. Test with VoiceOver and NVDA and record the results in this README.
3. Add screenshots of the showcase in light and dark themes.
4. Add a Select component following the WAI-ARIA listbox pattern, with keyboard tests.
5. Extract tokens into a standalone CSS file so non-React pages can use them.

