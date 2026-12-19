import { describe, expect, it } from "vitest";
import { COMPONENT_INDEX, filterComponents } from "./component-index";

describe("component index filtering", () => {
  it("returns every component for an empty search and All category", () => {
    expect(filterComponents(COMPONENT_INDEX, "", "All")).toHaveLength(8);
  });

  it("searches names, descriptions, and tags case-insensitively", () => {
    expect(
      filterComponents(COMPONENT_INDEX, "KEYBOARD", "All").map((item) => item.id),
    ).toEqual(["tabs"]);
    expect(
      filterComponents(COMPONENT_INDEX, "live region", "All").map((item) => item.id),
    ).toEqual(["alert"]);
  });

  it("combines category and search filters", () => {
    expect(
      filterComponents(COMPONENT_INDEX, "error", "Forms").map((item) => item.id),
    ).toEqual(["textfield"]);
    expect(filterComponents(COMPONENT_INDEX, "error", "Navigation")).toEqual([]);
  });
});
