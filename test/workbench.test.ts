import { describe, expect, test } from "vitest";
import {
  WORKBENCH_PACKAGE_NAME,
  WORKBENCH_VERSION,
  isWorkbenchBuild,
} from "../src";

describe("workbench metadata", () => {
  test("exports the standalone build identity", () => {
    expect(WORKBENCH_PACKAGE_NAME).toBe("consola-workbench");
    expect(WORKBENCH_VERSION).toMatch(/-workbench\.1$/);
    expect(isWorkbenchBuild).toBe(true);
  });
});
