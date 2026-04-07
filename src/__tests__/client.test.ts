import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { originalityRequest } from "../client.js";

describe("originalityRequest", () => {
  const mockFetch = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", mockFetch);
    vi.stubEnv("ORIGINALITY_API_KEY", "test-api-key");
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("throws if ORIGINALITY_API_KEY is not set", async () => {
    vi.stubEnv("ORIGINALITY_API_KEY", "");
    await expect(originalityRequest("GET", "/credit-balance")).rejects.toThrow(
      "ORIGINALITY_API_KEY environment variable is not set"
    );
  });

  it("makes GET request with correct URL and headers", async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ credits: 100 }),
    });

    await originalityRequest("GET", "/credit-balance");

    expect(mockFetch).toHaveBeenCalledWith(
      "https://api.originality.ai/api/v3/credit-balance",
      expect.objectContaining({
        method: "GET",
        headers: {
          "X-OAI-API-KEY": "test-api-key",
          "Content-Type": "application/json",
        },
        body: undefined,
      })
    );
  });

  it("makes POST request with body", async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ results: {} }),
    });

    await originalityRequest("POST", "/scan", {
      title: "test",
      content: "hello world",
      check_ai: true,
    });

    expect(mockFetch).toHaveBeenCalledWith(
      "https://api.originality.ai/api/v3/scan",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          title: "test",
          content: "hello world",
          check_ai: true,
        }),
      })
    );
  });

  it("appends query params and filters undefined/null/empty values", async () => {
    let capturedUrl = "";
    mockFetch.mockImplementation((url: string) => {
      capturedUrl = url;
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({}),
      });
    });

    await originalityRequest("GET", "/scan-results", undefined, {
      scanId: "123",
      empty: undefined,
      nullVal: undefined,
    });

    const url = new URL(capturedUrl);
    expect(url.searchParams.get("scanId")).toBe("123");
    expect(url.searchParams.has("empty")).toBe(false);
    expect(url.searchParams.has("nullVal")).toBe(false);
  });

  it("returns parsed JSON on success", async () => {
    const expected = { credits: 500 };
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(expected),
    });

    const result = await originalityRequest("GET", "/credit-balance");
    expect(result).toEqual(expected);
  });

  it("throws on non-2xx response", async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 401,
      text: () => Promise.resolve("Unauthorized"),
    });

    await expect(originalityRequest("GET", "/credit-balance")).rejects.toThrow(
      "Originality API error 401: Unauthorized"
    );
  });

  it("handles text() failure gracefully on error", async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 500,
      text: () => Promise.reject(new Error("parse failed")),
    });

    await expect(originalityRequest("GET", "/credit-balance")).rejects.toThrow(
      "Originality API error 500:"
    );
  });
});
