import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("../../client.js", () => ({
  originalityRequest: vi.fn().mockResolvedValue({ success: true }),
}));

import { originalityRequest } from "../../client.js";
import { scanTools } from "../../tools/scan.js";

const mockRequest = vi.mocked(originalityRequest);

describe("scanTools", () => {
  beforeEach(() => {
    mockRequest.mockClear();
  });

  it("exports 4 tools", () => {
    expect(scanTools).toHaveLength(4);
  });

  it("has no duplicate tool names", () => {
    const names = scanTools.map((t: any) => t.name);
    expect(new Set(names).size).toBe(names.length);
  });

  // 1. originality_scan
  describe("originality_scan", () => {
    const tool = scanTools.find((t: any) => t.name === "originality_scan")!;

    it("exists with correct name", () => {
      expect(tool).toBeDefined();
      expect(tool.name).toBe("originality_scan");
    });

    it("has a description", () => {
      expect(tool.description).toBeTruthy();
    });

    it("has a valid input schema", () => {
      expect(tool.inputSchema).toBeDefined();
    });

    it("calls originalityRequest with required params", async () => {
      await tool.handler({
        title: "Test Scan",
        content: "This is test content for scanning.",
        check_ai: true,
        check_plagiarism: false,
        check_facts: false,
        check_readability: false,
        check_grammar: false,
        check_contentOptimizer: false,
        aiModelVersion: "turbo",
      });

      expect(mockRequest).toHaveBeenCalledWith("POST", "/scan", {
        title: "Test Scan",
        content: "This is test content for scanning.",
        check_ai: true,
        check_plagiarism: false,
        check_facts: false,
        check_readability: false,
        check_grammar: false,
        check_contentOptimizer: false,
        aiModelVersion: "turbo",
      });
    });

    it("includes optional params when provided", async () => {
      await tool.handler({
        title: "SEO Scan",
        content: "Content for SEO analysis.",
        check_ai: true,
        check_plagiarism: true,
        check_facts: true,
        check_readability: true,
        check_grammar: true,
        check_contentOptimizer: true,
        aiModelVersion: "lite",
        optimizerQuery: "best coffee",
        optimizerCountry: "United States",
        optimizerDevice: "desktop",
        optimizerPublishingDomain: "https://example.com",
        storeScan: true,
        excludedUrls: ["https://skip.com"],
      });

      expect(mockRequest).toHaveBeenCalledWith("POST", "/scan", {
        title: "SEO Scan",
        content: "Content for SEO analysis.",
        check_ai: true,
        check_plagiarism: true,
        check_facts: true,
        check_readability: true,
        check_grammar: true,
        check_contentOptimizer: true,
        aiModelVersion: "lite",
        optimizerQuery: "best coffee",
        optimizerCountry: "United States",
        optimizerDevice: "desktop",
        optimizerPublishingDomain: "https://example.com",
        storeScan: true,
        excludedUrls: ["https://skip.com"],
      });
    });

    it("omits optional params when not provided", async () => {
      await tool.handler({
        title: "Minimal",
        content: "Test",
        check_ai: false,
        check_plagiarism: false,
        check_facts: false,
        check_readability: false,
        check_grammar: false,
        check_contentOptimizer: false,
        aiModelVersion: "multilang",
      });

      const callBody = mockRequest.mock.calls[0][2];
      expect(callBody).not.toHaveProperty("optimizerQuery");
      expect(callBody).not.toHaveProperty("optimizerCountry");
      expect(callBody).not.toHaveProperty("optimizerDevice");
      expect(callBody).not.toHaveProperty("optimizerPublishingDomain");
      expect(callBody).not.toHaveProperty("storeScan");
      expect(callBody).not.toHaveProperty("excludedUrls");
    });
  });

  // 2. originality_batch_scan
  describe("originality_batch_scan", () => {
    const tool = scanTools.find(
      (t: any) => t.name === "originality_batch_scan"
    )!;

    it("exists with correct name", () => {
      expect(tool).toBeDefined();
      expect(tool.name).toBe("originality_batch_scan");
    });

    it("has a description", () => {
      expect(tool.description).toBeTruthy();
    });

    it("has a valid input schema", () => {
      expect(tool.inputSchema).toBeDefined();
    });

    it("calls originalityRequest correctly", async () => {
      await tool.handler({
        items: [
          { title: "Item 1", content: "First content" },
          { title: "Item 2", content: "Second content" },
        ],
        check_ai: true,
        check_plagiarism: false,
        check_facts: false,
        check_readability: false,
        check_grammar: false,
        check_contentOptimizer: false,
        aiModelVersion: "turbo",
      });

      expect(mockRequest).toHaveBeenCalledWith("POST", "/batch-scan", {
        items: [
          { title: "Item 1", content: "First content" },
          { title: "Item 2", content: "Second content" },
        ],
        check_ai: true,
        check_plagiarism: false,
        check_facts: false,
        check_readability: false,
        check_grammar: false,
        check_contentOptimizer: false,
        aiModelVersion: "turbo",
      });
    });

    it("includes storeScan when provided", async () => {
      await tool.handler({
        items: [{ title: "T", content: "C" }],
        check_ai: true,
        check_plagiarism: false,
        check_facts: false,
        check_readability: false,
        check_grammar: false,
        check_contentOptimizer: false,
        aiModelVersion: "lite",
        storeScan: true,
      });

      expect(mockRequest).toHaveBeenCalledWith(
        "POST",
        "/batch-scan",
        expect.objectContaining({ storeScan: true })
      );
    });
  });

  // 3. originality_scan_url
  describe("originality_scan_url", () => {
    const tool = scanTools.find(
      (t: any) => t.name === "originality_scan_url"
    )!;

    it("exists with correct name", () => {
      expect(tool).toBeDefined();
      expect(tool.name).toBe("originality_scan_url");
    });

    it("has a description", () => {
      expect(tool.description).toBeTruthy();
    });

    it("has a valid input schema", () => {
      expect(tool.inputSchema).toBeDefined();
    });

    it("calls originalityRequest with url in body", async () => {
      await tool.handler({
        url: "https://example.com/article",
        check_ai: true,
        check_plagiarism: true,
        check_facts: false,
        check_readability: false,
        check_grammar: false,
        check_contentOptimizer: false,
        aiModelVersion: "turbo",
      });

      expect(mockRequest).toHaveBeenCalledWith("POST", "/scan-url", {
        url: "https://example.com/article",
        check_ai: true,
        check_plagiarism: true,
        check_facts: false,
        check_readability: false,
        check_grammar: false,
        check_contentOptimizer: false,
        aiModelVersion: "turbo",
      });
    });

    it("includes optional params when provided", async () => {
      await tool.handler({
        url: "https://example.com",
        title: "URL Scan",
        check_ai: true,
        check_plagiarism: false,
        check_facts: false,
        check_readability: false,
        check_grammar: false,
        check_contentOptimizer: true,
        aiModelVersion: "lite",
        optimizerQuery: "keyword",
        optimizerCountry: "United States",
        optimizerDevice: "mobile",
        optimizerPublishingDomain: "https://myblog.com",
        storeScan: false,
        excludedUrls: ["https://ignore.com"],
      });

      expect(mockRequest).toHaveBeenCalledWith("POST", "/scan-url", {
        url: "https://example.com",
        title: "URL Scan",
        check_ai: true,
        check_plagiarism: false,
        check_facts: false,
        check_readability: false,
        check_grammar: false,
        check_contentOptimizer: true,
        aiModelVersion: "lite",
        optimizerQuery: "keyword",
        optimizerCountry: "United States",
        optimizerDevice: "mobile",
        optimizerPublishingDomain: "https://myblog.com",
        storeScan: false,
        excludedUrls: ["https://ignore.com"],
      });
    });
  });

  // 4. originality_get_scan_results
  describe("originality_get_scan_results", () => {
    const tool = scanTools.find(
      (t: any) => t.name === "originality_get_scan_results"
    )!;

    it("exists with correct name", () => {
      expect(tool).toBeDefined();
      expect(tool.name).toBe("originality_get_scan_results");
    });

    it("has a description", () => {
      expect(tool.description).toBeTruthy();
    });

    it("has a valid input schema", () => {
      expect(tool.inputSchema).toBeDefined();
    });

    it("calls originalityRequest with scanId as query param", async () => {
      await tool.handler({ scanId: "abc-123" });

      expect(mockRequest).toHaveBeenCalledWith(
        "GET",
        "/scan-results",
        undefined,
        { scanId: "abc-123" }
      );
    });
  });
});
