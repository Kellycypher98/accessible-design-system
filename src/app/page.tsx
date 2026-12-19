"use client";

import { useEffect, useState } from "react";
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
    <main className="page" id="main">
      <header className="page__header">
        <div>
          <h1>Accessible Design System</h1>
          <p className="page__lede">
            Eight React components built around keyboard access, visible focus,
            and correct ARIA wiring. Tab through this page: every control is
            reachable, labelled, and shows where focus is.
          </p>
        </div>
        <div className="row" role="group" aria-label="Colour theme">
          {(["system", "light", "dark"] as const).map((option) => (
            <Button
              key={option}
              variant={theme === option ? "primary" : "secondary"}
              size="sm"
              aria-pressed={theme === option}
              onClick={() => setTheme(option)}
            >
              {option[0].toUpperCase() + option.slice(1)}
            </Button>
          ))}
        </div>
      </header>

      <section className="showcase-section" aria-labelledby="buttons-heading">
        <h2 id="buttons-heading">Button</h2>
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
      </section>

      <section className="showcase-section" aria-labelledby="form-heading">
        <h2 id="form-heading">TextField, Switch, and Alert</h2>
        <div className="stack">
          <TextField
            label="Email address"
            type="email"
            autoComplete="email"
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
      </section>

      <section className="showcase-section" aria-labelledby="feedback-heading">
        <h2 id="feedback-heading">Alert and Badge</h2>
        <div className="stack">
          <Alert tone="info" title="Heads up">
            <p>Info and success alerts use a polite live region.</p>
          </Alert>
          <Alert tone="warning" title="Storage almost full">
            <p>Warnings and errors use an assertive live region.</p>
          </Alert>
          <Alert tone="danger" title="Upload failed">
            <p>The file was too large. Try a file under 100 MB.</p>
          </Alert>
          <div className="row">
            <Badge>Draft</Badge>
            <Badge tone="success">Published</Badge>
            <Badge tone="warning">Needs review</Badge>
            <Badge tone="danger">Failed</Badge>
            <Badge tone="info">Scheduled</Badge>
          </div>
        </div>
      </section>

      <section className="showcase-section" aria-labelledby="card-heading">
        <h2 id="card-heading">Card</h2>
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
      </section>

      <section className="showcase-section" aria-labelledby="tabs-heading">
        <h2 id="tabs-heading">Tabs</h2>
        <p>
          Focus a tab, then use Left and Right arrows, Home, and End. Only the
          selected tab is in the tab order.
        </p>
        <Tabs
          label="Project details"
          items={[
            {
              id: "overview",
              label: "Overview",
              content: <p>What the project is and who it is for.</p>,
            },
            {
              id: "accessibility",
              label: "Accessibility",
              content: (
                <p>Keyboard pattern, focus order, and ARIA wiring notes.</p>
              ),
            },
            {
              id: "tokens",
              label: "Tokens",
              content: <p>Colour, spacing, radius, and type tokens.</p>,
            },
          ]}
        />
      </section>

      <section className="showcase-section" aria-labelledby="dialog-heading">
        <h2 id="dialog-heading">Dialog</h2>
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
      </section>
    </main>
  );
}
