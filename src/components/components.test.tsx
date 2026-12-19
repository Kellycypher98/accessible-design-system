import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { nextTabIndex } from "@/lib/tabs";
import { Alert } from "./Alert";
import { Button } from "./Button";
import { Dialog } from "./Dialog";
import { Switch } from "./Switch";
import { Tabs } from "./Tabs";
import { TextField } from "./TextField";

describe("Button", () => {
  it("renders an accessible name and fires click", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save changes</Button>);
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("loading state sets aria-busy, shows the loading label, and blocks clicks", () => {
    const onClick = vi.fn();
    render(
      <Button loading loadingLabel="Saving" onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Saving" });
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect((button as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("disabled button cannot be activated", () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Delete
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Delete" });
    expect((button as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe("TextField", () => {
  it("connects label, hint, and error to the input", () => {
    render(
      <TextField
        label="Email address"
        hint="Used only for account messages."
        error="Enter an email address with an @ sign."
        required
      />,
    );
    const input = screen.getByLabelText(/Email address/);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-required")).toBe("true");
    const describedBy = input.getAttribute("aria-describedby") ?? "";
    const describedText = describedBy
      .split(" ")
      .map((id) => document.getElementById(id)?.textContent ?? "")
      .join(" ");
    expect(describedText).toContain("Used only for account messages.");
    expect(describedText).toContain("Enter an email address with an @ sign.");
  });

  it("has no aria-invalid or describedby when there is no hint or error", () => {
    render(<TextField label="Name" />);
    const input = screen.getByLabelText("Name");
    expect(input.getAttribute("aria-invalid")).toBeNull();
    expect(input.getAttribute("aria-describedby")).toBeNull();
  });
});

describe("Alert", () => {
  it("uses role alert for danger and role status for success", () => {
    render(
      <>
        <Alert tone="danger" title="Upload failed" />
        <Alert tone="success" title="Saved" />
      </>,
    );
    expect(screen.getByRole("alert").textContent).toContain("Upload failed");
    expect(screen.getByRole("status").textContent).toContain("Saved");
  });
});

describe("Switch", () => {
  it("exposes role switch with aria-checked and toggles on click", () => {
    const onChange = vi.fn();
    render(
      <Switch
        label="Email notifications"
        description="Get a message when processing finishes."
        checked={false}
        onChange={onChange}
      />,
    );
    const toggle = screen.getByRole("switch", { name: /Email notifications/ });
    expect(toggle.getAttribute("aria-checked")).toBe("false");
    const descriptionId = toggle.getAttribute("aria-describedby");
    expect(document.getElementById(descriptionId ?? "")?.textContent).toContain(
      "Get a message",
    );
    fireEvent.click(toggle);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("reflects the checked state and respects disabled", () => {
    const onChange = vi.fn();
    render(
      <Switch label="Beta" checked disabled onChange={onChange} />,
    );
    const toggle = screen.getByRole("switch", { name: /Beta/ });
    expect(toggle.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(toggle);
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe("Tabs keyboard logic", () => {
  it("moves with wrap-around and supports Home and End", () => {
    expect(nextTabIndex("ArrowRight", 0, 3)).toBe(1);
    expect(nextTabIndex("ArrowRight", 2, 3)).toBe(0);
    expect(nextTabIndex("ArrowLeft", 0, 3)).toBe(2);
    expect(nextTabIndex("Home", 2, 3)).toBe(0);
    expect(nextTabIndex("End", 0, 3)).toBe(2);
    expect(nextTabIndex("Tab", 0, 3)).toBeNull();
    expect(nextTabIndex("ArrowRight", 0, 0)).toBeNull();
  });
});

describe("Tabs component", () => {
  const items = [
    { id: "one", label: "One", content: <p>First panel</p> },
    { id: "two", label: "Two", content: <p>Second panel</p> },
    { id: "three", label: "Three", content: <p>Third panel</p> },
  ];

  it("wires tablist, aria-selected, controls, and roving tabindex", () => {
    render(<Tabs label="Details" items={items} />);
    const first = screen.getByRole("tab", { name: "One" });
    const second = screen.getByRole("tab", { name: "Two" });
    expect(screen.getByRole("tablist", { name: "Details" })).toBeTruthy();
    expect(first.getAttribute("aria-selected")).toBe("true");
    expect(first.tabIndex).toBe(0);
    expect(second.getAttribute("aria-selected")).toBe("false");
    expect(second.tabIndex).toBe(-1);
    const panel = document.getElementById(
      first.getAttribute("aria-controls") ?? "",
    );
    expect(panel?.getAttribute("role")).toBe("tabpanel");
    expect(panel?.getAttribute("aria-labelledby")).toBe(first.id);
    expect(panel?.hidden).toBe(false);
  });

  it("arrow keys move selection and focus, Home and End jump", () => {
    render(<Tabs label="Details" items={items} />);
    const first = screen.getByRole("tab", { name: "One" });
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowRight" });
    const second = screen.getByRole("tab", { name: "Two" });
    expect(second.getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(second);

    fireEvent.keyDown(second, { key: "End" });
    const third = screen.getByRole("tab", { name: "Three" });
    expect(third.getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(third);

    fireEvent.keyDown(third, { key: "ArrowRight" });
    expect(first.getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(first);

    fireEvent.keyDown(first, { key: "ArrowLeft" });
    expect(third.getAttribute("aria-selected")).toBe("true");
  });

  it("clicking a tab selects its panel and hides the others", () => {
    render(<Tabs label="Details" items={items} />);
    fireEvent.click(screen.getByRole("tab", { name: "Two" }));
    expect(screen.getByText("Second panel").closest<HTMLElement>("[role='tabpanel']")?.hidden).toBe(false);
    expect(screen.getByText("First panel").closest<HTMLElement>("[role='tabpanel']")?.hidden).toBe(true);
  });
});

describe("Dialog", () => {
  it("renders a labelled native dialog when open", () => {
    render(
      <Dialog
        open
        title="Delete this project?"
        description="This cannot be undone."
        onClose={() => undefined}
        footer={<Button variant="secondary">Cancel</Button>}
      />,
    );
    const dialog = document.querySelector("dialog");
    expect(dialog).toBeTruthy();
    const labelledBy = dialog?.getAttribute("aria-labelledby") ?? "";
    expect(document.getElementById(labelledBy)?.textContent).toBe(
      "Delete this project?",
    );
    const describedBy = dialog?.getAttribute("aria-describedby") ?? "";
    expect(document.getElementById(describedBy)?.textContent).toBe(
      "This cannot be undone.",
    );
  });
});
