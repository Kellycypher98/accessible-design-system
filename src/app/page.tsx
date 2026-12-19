"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Dialog,
  Switch,
  Tabs,
  TextField,
} from "@/components";

const GITHUB_URL = "https://github.com/Kellycypher98/accessible-design-system";

const FOUNDATION_LINKS = [{ id: "tokens", label: "Design tokens" }];

const COMPONENT_LINKS = [
  { id: "button", label: "Button" },
  { id: "textfield", label: "TextField" },
  { id: "switch", label: "Switch" },
  { id: "alert", label: "Alert" },
  { id: "badge", label: "Badge" },
  { id: "card", label: "Card" },
  { id: "tabs", label: "Tabs" },
  { id: "dialog", label: "Dialog" },
];

const COLOR_TOKENS = [
  { name: "Primary", token: "--ads-color-primary", value: "#0b53d6" },
  { name: "Accent", token: "--ads-color-accent", value: "#0077a8" },
  { name: "Text", token: "--ads-color-text", value: "#0a1730" },
  { name: "Muted text", token: "--ads-color-text-muted", value: "#43536e" },
  { name: "Background", token: "--ads-color-bg", value: "#f6f8fc" },
  { name: "Surface", token: "--ads-color-surface", value: "#edf1f8" },
  { name: "Border", token: "--ads-color-border", value: "#c9d4e6" },
  { name: "Danger", token: "--ads-color-danger", value: "#b42318" },
  { name: "Success", token: "--ads-color-success-dot", value: "#1a7f43" },
  { name: "Warning", token: "--ads-color-warning-dot", value: "#b54708" },
  { name: "Focus ring", token: "--ads-color-focus", value: "#d97706" },
];

const SPACING_TOKENS = [
  { token: "--ads-space-1", value: "0.25rem" },
  { token: "--ads-space-2", value: "0.5rem" },
  { token: "--ads-space-3", value: "0.75rem" },
  { token: "--ads-space-4", value: "1rem" },
  { token: "--ads-space-6", value: "1.5rem" },
  { token: "--ads-space-8", value: "2rem" },
  { token: "--ads-space-12", value: "3rem" },
  { token: "--ads-space-16", value: "4rem" },
];

const RADIUS_TOKENS = [
  { token: "--ads-radius-sm", value: "0.5rem" },
  { token: "--ads-radius-md", value: "0.75rem" },
  { token: "--ads-radius-lg", value: "1rem" },
  { token: "--ads-radius-xl", value: "1.375rem" },
  { token: "--ads-radius-pill", value: "999px" },
];

function Section({
  id,
  kicker,
  title,
  purpose,
  notes,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  purpose: string;
  notes: ReactNode[];
  children: ReactNode;
}) {
  return (
    <section className="doc-section" id={id} aria-labelledby={`${id}-heading`}>
      <div className="doc-section__header">
        <span className="doc-section__kicker">{kicker}</span>
        <h2 id={`${id}-heading`}>{title}</h2>
        <p className="doc-section__purpose">{purpose}</p>
      </div>
      <div className="preview">
        <span className="preview__label" aria-hidden="true">
          Live preview
        </span>
        {children}
      </div>
      <div className="a11y-notes">
        <h3 className="a11y-notes__title">Accessibility notes</h3>
        <ul className="chip-list">
          {notes.map((note, index) => (
            <li key={index}>{note}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function ShowcasePage() {
  const [theme, setTheme] = useState<"system" | "light" | "dark">("system");
  const [notifications, setNotifications] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | undefined>();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (theme === "system") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.dataset.theme = theme;
    }
  }, [theme]);

  function handleSave() {
    if (!email.includes("@")) {
      setEmailError("Enter an email address with an @ sign, for example name@example.com.");
      setSaved(false);
      return;
    }
    setEmailError(undefined);
    setSaved(true);
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Accessible Design System, back to top">
          <span className="brand__mark" aria-hidden="true">
            A
          </span>
          <span className="brand__name">
            Accessible Design System
            <small>React · TypeScript · WCAG-minded</small>
          </span>
        </a>
        <div className="site-header__spacer" />
        <div className="theme-toggle" role="group" aria-label="Colour theme">
          {(["system", "light", "dark"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={theme === option}
              onClick={() => setTheme(option)}
            >
              {option[0].toUpperCase() + option.slice(1)}
            </button>
          ))}
        </div>
        <a className="header-link" href={GITHUB_URL}>
          <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
          <span>GitHub</span>
        </a>
      </header>

      <div className="shell" id="top">
        <aside className="sidebar">
          <nav aria-label="Documentation">
            <p className="sidebar__heading">Foundations</p>
            <ul>
              {FOUNDATION_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`}>
                    <span className="nav-dot" aria-hidden="true" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="sidebar__heading">Components</p>
            <ul>
              {COMPONENT_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`}>
                    <span className="nav-dot" aria-hidden="true" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <main className="content" id="main">
          <div className="hero">
            <div className="hero__inner">
              <span className="eyebrow">Accessibility is behavior, not styling</span>
              <h1>
                Components everyone can <span className="hero__accent">actually use.</span>
              </h1>
              <p className="hero__lede">
                Eight React components built around keyboard access, visible
                focus, and correct ARIA wiring. Tab through this page: every
                control is reachable, labelled, and shows exactly where focus is.
              </p>
              <div className="hero__actions">
                <a className="hero__cta hero__cta--primary" href="#button">
                  Explore components
                </a>
                <a className="hero__cta hero__cta--secondary" href="#tokens">
                  View design tokens
                </a>
              </div>
              <ul className="hero__stats">
                <li>
                  <strong>8</strong>
                  <span>components</span>
                </li>
                <li>
                  <strong>13</strong>
                  <span>accessibility tests</span>
                </li>
                <li>
                  <strong>2</strong>
                  <span>themes, one token set</span>
                </li>
                <li>
                  <strong>0</strong>
                  <span>styling dependencies</span>
                </li>
              </ul>
            </div>
          </div>

          <section className="doc-section" id="tokens" aria-labelledby="tokens-heading">
            <div className="doc-section__header">
              <span className="doc-section__kicker">Foundations</span>
              <h2 id="tokens-heading">Design tokens</h2>
              <p className="doc-section__purpose">
                Deep navy with a neon blue accent, expressed as plain CSS
                custom properties. Components only consume tokens, so the
                light and dark themes are one token swap, never a rewrite.
                Swatches below follow the active theme; values shown are the
                light theme.
              </p>
            </div>

            <div className="foundation-block">
              <h3>Colour</h3>
              <div className="swatch-grid">
                {COLOR_TOKENS.map((color) => (
                  <div className="swatch" key={color.token}>
                    <div
                      className="swatch__chip"
                      style={{ background: `var(${color.token})` }}
                      aria-hidden="true"
                    />
                    <div className="swatch__meta">
                      <span className="swatch__name">{color.name}</span>
                      <span className="swatch__value">{color.token}</span>
                      <span className="swatch__value">{color.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="foundation-block">
              <h3>Spacing scale</h3>
              <div className="scale-list">
                {SPACING_TOKENS.map((space) => (
                  <div className="scale-row" key={space.token}>
                    <span className="scale-row__label">
                      {space.token.replace("--ads-", "")} · {space.value}
                    </span>
                    <div
                      className="scale-bar"
                      style={{ width: `var(${space.token})` }}
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="foundation-block">
              <h3>Radius</h3>
              <div className="radius-grid">
                {RADIUS_TOKENS.map((radius) => (
                  <div className="radius-sample" key={radius.token}>
                    <div
                      className="radius-sample__box"
                      style={{ borderRadius: `var(${radius.token})` }}
                      aria-hidden="true"
                    />
                    <span>
                      {radius.token.replace("--ads-", "")}
                      <br />
                      {radius.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="foundation-block">
              <h3>Typography</h3>
              <div className="type-specimens">
                <p>
                  <span className="specimen-label">2xl / 800</span>
                  <span style={{ fontSize: "var(--ads-font-size-2xl)", fontWeight: 800, letterSpacing: "-0.025em" }}>
                    Heading
                  </span>
                </p>
                <p>
                  <span className="specimen-label">xl / 700</span>
                  <span style={{ fontSize: "var(--ads-font-size-xl)", fontWeight: 700, letterSpacing: "-0.02em" }}>
                    Section title
                  </span>
                </p>
                <p>
                  <span className="specimen-label">lg / 400</span>
                  <span style={{ fontSize: "var(--ads-font-size-lg)" }}>
                    Lead paragraph text for introductions.
                  </span>
                </p>
                <p>
                  <span className="specimen-label">md / 400</span>
                  <span>Body text at 1rem with 1.55 line height.</span>
                </p>
                <p>
                  <span className="specimen-label">sm / 400</span>
                  <span style={{ fontSize: "var(--ads-font-size-sm)", color: "var(--ads-color-text-muted)" }}>
                    Hints, captions, and secondary detail.
                  </span>
                </p>
              </div>
            </div>
          </section>

          <Section
            id="button"
            kicker="Component 01"
            title="Button"
            purpose="Four variants and three sizes for primary actions, secondary choices, quiet inline actions, and destructive operations."
            notes={[
              <>Native <code className="inline">button</code> element</>,
              <><kbd>Enter</kbd> and <kbd>Space</kbd> activate</>,
              <>Loading sets <code className="inline">aria-busy</code></>,
              "Disabled uses the native attribute",
              "44px minimum target at medium size",
            ]}
          >
            <div className="row">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Delete</Button>
              <Button disabled>Disabled</Button>
              <Button loading loadingLabel="Saving">
                Save
              </Button>
            </div>
            <div className="row">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          </Section>

          <Section
            id="textfield"
            kicker="Component 02"
            title="TextField"
            purpose="A labelled input with optional hint and error text. Submit it empty to see the error state and how the message explains the fix."
            notes={[
              <>Label linked with <code className="inline">htmlFor</code></>,
              <>Hint and error wired via <code className="inline">aria-describedby</code></>,
              <>Error sets <code className="inline">aria-invalid</code></>,
              <>Required sets <code className="inline">aria-required</code> plus a visible marker</>,
            ]}
          >
            <div className="stack">
              <TextField
                label="Email address"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                required
                hint="Used only for account messages."
                error={emailError}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <div className="row">
                <Button onClick={handleSave}>Save email</Button>
              </div>
              {saved ? (
                <Alert tone="success" title="Email saved">
                  <p>Your email address was saved.</p>
                </Alert>
              ) : null}
            </div>
          </Section>

          <Section
            id="switch"
            kicker="Component 03"
            title="Switch"
            purpose="An on and off toggle for settings that take effect immediately, with a label and supporting description."
            notes={[
              <>Real button with <code className="inline">role="switch"</code></>,
              <><code className="inline">aria-checked</code> mirrors visual state</>,
              <><kbd>Space</kbd> and <kbd>Enter</kbd> toggle natively</>,
              "Description linked for screen readers",
            ]}
          >
            <div className="stack">
              <Switch
                label="Email notifications"
                description="Get a message when a reel finishes processing."
                checked={notifications}
                onChange={setNotifications}
              />
              <Switch
                label="Beta features"
                description="Unavailable on this plan."
                checked={false}
                onChange={() => undefined}
                disabled
              />
            </div>
          </Section>

          <Section
            id="alert"
            kicker="Component 04"
            title="Alert"
            purpose="Inline messages in four tones. The tone controls how assertively assistive technology announces the message."
            notes={[
              <>Warning and danger use <code className="inline">role="alert"</code></>,
              <>Info and success use <code className="inline">role="status"</code></>,
              "Meaning is in the title text, not the colour",
              "Icon is decorative and hidden from assistive tech",
            ]}
          >
            <div className="stack">
              <Alert tone="info" title="Heads up">
                <p>Info and success alerts use a polite live region.</p>
              </Alert>
              <Alert tone="success" title="Changes saved">
                <p>Your settings were updated just now.</p>
              </Alert>
              <Alert tone="warning" title="Storage almost full">
                <p>Warnings and errors use an assertive live region.</p>
              </Alert>
              <Alert tone="danger" title="Upload failed">
                <p>The file was too large. Try a file under 100 MB.</p>
              </Alert>
            </div>
          </Section>

          <Section
            id="badge"
            kicker="Component 05"
            title="Badge"
            purpose="A compact status pill in five tones for lists, tables, and card footers."
            notes={[
              "Visible text is the status",
              "Colour and dot only reinforce meaning",
              "Never the only way state is communicated",
            ]}
          >
            <div className="row">
              <Badge>Draft</Badge>
              <Badge tone="success">Published</Badge>
              <Badge tone="warning">Needs review</Badge>
              <Badge tone="danger">Failed</Badge>
              <Badge tone="info">Scheduled</Badge>
            </div>
          </Section>

          <Section
            id="card"
            kicker="Component 06"
            title="Card"
            purpose="A titled surface with body content and an optional footer for actions and status."
            notes={[
              "Title heading level is configurable, h2 to h4",
              "Keeps the page outline logical",
              "Hover lift respects reduced motion",
            ]}
          >
            <Card
              title="Blackshades reel"
              headingLevel={3}
              footer={
                <>
                  <Button variant="secondary" size="sm">
                    View insights
                  </Button>
                  <Badge tone="success">Published</Badge>
                </>
              }
            >
              <p>262 views, 4 likes, 4 saves in the first two checks.</p>
            </Card>
          </Section>

          <Section
            id="tabs"
            kicker="Component 07"
            title="Tabs"
            purpose="Tabbed panels following the WAI-ARIA tabs pattern with automatic activation. Focus a tab and try the arrow keys."
            notes={[
              <>Roving <code className="inline">tabIndex</code>, one tab stop</>,
              <><kbd>←</kbd> <kbd>→</kbd> move with wrap-around</>,
              <><kbd>Home</kbd> and <kbd>End</kbd> jump to ends</>,
              <><code className="inline">aria-selected</code> and <code className="inline">aria-controls</code> wired</>,
            ]}
          >
            <Tabs
              label="Project details"
              items={[
                {
                  id: "overview",
                  label: "Overview",
                  content: (
                    <p>
                      <strong>Overview.</strong> What the project is and who it
                      is for.
                    </p>
                  ),
                },
                {
                  id: "accessibility",
                  label: "Accessibility",
                  content: (
                    <p>
                      <strong>Accessibility.</strong> Keyboard pattern, focus
                      order, and ARIA wiring notes.
                    </p>
                  ),
                },
                {
                  id: "tokens",
                  label: "Tokens",
                  content: (
                    <p>
                      <strong>Tokens.</strong> Colour, spacing, radius, and
                      type tokens.
                    </p>
                  ),
                },
              ]}
            />
          </Section>

          <Section
            id="dialog"
            kicker="Component 08"
            title="Dialog"
            purpose="A modal confirmation built on the native dialog element, so the browser provides the focus trap and inert background."
            notes={[
              <>Native <code className="inline">dialog</code> with <code className="inline">showModal()</code></>,
              <><kbd>Esc</kbd> closes</>,
              "Focus returns to the opener on close",
              <>Labelled and described by its heading and text</>,
            ]}
          >
            <div className="row">
              <Button variant="danger" onClick={() => setDialogOpen(true)}>
                Delete project
              </Button>
            </div>
            <Dialog
              open={dialogOpen}
              title="Delete this project?"
              description="This removes the project and its history. This cannot be undone."
              onClose={() => setDialogOpen(false)}
              footer={
                <>
                  <Button variant="secondary" onClick={() => setDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button variant="danger" onClick={() => setDialogOpen(false)}>
                    Delete project
                  </Button>
                </>
              }
            />
          </Section>

          <footer className="site-footer">
            <p>
              Built with Next.js, React, and TypeScript. Tokens are plain CSS
              custom properties, so there is no styling runtime and no
              dependency beyond React.
            </p>
            <a href={GITHUB_URL}>View the source on GitHub</a>
          </footer>
        </main>
      </div>
    </>
  );
}
