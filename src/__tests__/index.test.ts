import { describe, it, expect } from "vitest";
import { scanTools } from "../tools/scan.js";
import { creditTools } from "../tools/credits.js";

const allTools = [...scanTools, ...creditTools];

describe("Tool Registration", () => {
  it("has no duplicate tool names across all modules", () => {
    const names = allTools.map((t) => t.name);
    const duplicates = names.filter((name, i) => names.indexOf(name) !== i);
    expect(duplicates).toEqual([]);
  });

  it("all tools have required properties", () => {
    for (const tool of allTools) {
      expect(tool.name).toBeTruthy();
      expect(tool.description).toBeTruthy();
      expect(tool.inputSchema).toBeDefined();
      expect(typeof tool.handler).toBe("function");
    }
  });

  it("all tool names follow originality_ naming convention", () => {
    for (const tool of allTools) {
      expect(tool.name).toMatch(/^originality_/);
    }
  });

  it("registers the expected total number of tools", () => {
    expect(allTools.length).toBe(5);
  });

  it("each module exports a non-empty array", () => {
    const modules = [scanTools, creditTools];
    for (const mod of modules) {
      expect(Array.isArray(mod)).toBe(true);
      expect(mod.length).toBeGreaterThan(0);
    }
  });
});
