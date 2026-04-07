import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("../../client.js", () => ({
  originalityRequest: vi.fn().mockResolvedValue({ success: true }),
}));

import { originalityRequest } from "../../client.js";
import { creditTools } from "../../tools/credits.js";

const mockRequest = vi.mocked(originalityRequest);

describe("creditTools", () => {
  beforeEach(() => {
    mockRequest.mockClear();
  });

  it("exports 1 tool", () => {
    expect(creditTools).toHaveLength(1);
  });

  it("has no duplicate tool names", () => {
    const names = creditTools.map((t: any) => t.name);
    expect(new Set(names).size).toBe(names.length);
  });

  // 1. originality_get_credit_balance
  describe("originality_get_credit_balance", () => {
    const tool = creditTools.find(
      (t: any) => t.name === "originality_get_credit_balance"
    )!;

    it("exists with correct name", () => {
      expect(tool).toBeDefined();
      expect(tool.name).toBe("originality_get_credit_balance");
    });

    it("has a description", () => {
      expect(tool.description).toBeTruthy();
    });

    it("has a valid input schema", () => {
      expect(tool.inputSchema).toBeDefined();
    });

    it("calls originalityRequest correctly", async () => {
      await tool.handler({} as any);

      expect(mockRequest).toHaveBeenCalledWith("GET", "/credit-balance");
    });
  });
});
