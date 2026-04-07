import { z } from "zod";
import { originalityRequest } from "../client.js";

export const scanTools = [
  {
    name: "originality_scan",
    description:
      "Run a comprehensive content scan for AI detection, plagiarism, fact checking, readability, grammar/spelling, and SEO optimization. Requires plain text content. Each enabled check consumes credits.",
    inputSchema: z.object({
      title: z.string().describe("Identifier/label for the scan"),
      content: z.string().describe("Plain text content to analyze"),
      check_ai: z.boolean().describe("Enable AI detection"),
      check_plagiarism: z.boolean().describe("Enable plagiarism detection"),
      check_facts: z.boolean().describe("Enable factual accuracy verification"),
      check_readability: z.boolean().describe("Enable readability scoring"),
      check_grammar: z.boolean().describe("Enable grammar/spelling checks"),
      check_contentOptimizer: z
        .boolean()
        .describe("Enable SEO optimization analysis"),
      aiModelVersion: z
        .enum(["lite", "turbo", "multilang", "lite-102", "academic"])
        .describe("AI detection model to use"),
      optimizerQuery: z
        .string()
        .optional()
        .describe("Target keyword/phrase for SEO analysis"),
      optimizerCountry: z
        .string()
        .optional()
        .describe('Country for SEO analysis (e.g. "United States")'),
      optimizerDevice: z
        .enum(["desktop", "mobile"])
        .optional()
        .describe("Device type for SEO analysis"),
      optimizerPublishingDomain: z
        .string()
        .optional()
        .describe("Website URL for contextual SEO analysis"),
      storeScan: z
        .boolean()
        .optional()
        .describe("Whether to persist results for later retrieval"),
      excludedUrls: z
        .array(z.string())
        .optional()
        .describe("URLs to exclude from plagiarism checks"),
    }),
    handler: async (args: {
      title: string;
      content: string;
      check_ai: boolean;
      check_plagiarism: boolean;
      check_facts: boolean;
      check_readability: boolean;
      check_grammar: boolean;
      check_contentOptimizer: boolean;
      aiModelVersion: string;
      optimizerQuery?: string;
      optimizerCountry?: string;
      optimizerDevice?: string;
      optimizerPublishingDomain?: string;
      storeScan?: boolean;
      excludedUrls?: string[];
    }) => {
      const body: Record<string, unknown> = {
        title: args.title,
        content: args.content,
        check_ai: args.check_ai,
        check_plagiarism: args.check_plagiarism,
        check_facts: args.check_facts,
        check_readability: args.check_readability,
        check_grammar: args.check_grammar,
        check_contentOptimizer: args.check_contentOptimizer,
        aiModelVersion: args.aiModelVersion,
      };
      if (args.optimizerQuery !== undefined)
        body.optimizerQuery = args.optimizerQuery;
      if (args.optimizerCountry !== undefined)
        body.optimizerCountry = args.optimizerCountry;
      if (args.optimizerDevice !== undefined)
        body.optimizerDevice = args.optimizerDevice;
      if (args.optimizerPublishingDomain !== undefined)
        body.optimizerPublishingDomain = args.optimizerPublishingDomain;
      if (args.storeScan !== undefined) body.storeScan = args.storeScan;
      if (args.excludedUrls !== undefined)
        body.excludedUrls = args.excludedUrls;

      return originalityRequest("POST", "/scan", body);
    },
  },
  {
    name: "originality_batch_scan",
    description:
      "Process multiple content scans in a single request. Each item uses the same scan options. More efficient than individual scans for bulk content.",
    inputSchema: z.object({
      items: z
        .array(
          z.object({
            title: z.string().describe("Identifier/label for this scan item"),
            content: z.string().describe("Plain text content to analyze"),
          })
        )
        .describe("Array of content items to scan"),
      check_ai: z.boolean().describe("Enable AI detection for all items"),
      check_plagiarism: z
        .boolean()
        .describe("Enable plagiarism detection for all items"),
      check_facts: z
        .boolean()
        .describe("Enable fact checking for all items"),
      check_readability: z
        .boolean()
        .describe("Enable readability analysis for all items"),
      check_grammar: z
        .boolean()
        .describe("Enable grammar checking for all items"),
      check_contentOptimizer: z
        .boolean()
        .describe("Enable SEO optimization for all items"),
      aiModelVersion: z
        .enum(["lite", "turbo", "multilang", "lite-102", "academic"])
        .describe("AI detection model to use"),
      storeScan: z
        .boolean()
        .optional()
        .describe("Whether to persist results for later retrieval"),
    }),
    handler: async (args: {
      items: Array<{ title: string; content: string }>;
      check_ai: boolean;
      check_plagiarism: boolean;
      check_facts: boolean;
      check_readability: boolean;
      check_grammar: boolean;
      check_contentOptimizer: boolean;
      aiModelVersion: string;
      storeScan?: boolean;
    }) => {
      const body: Record<string, unknown> = {
        items: args.items,
        check_ai: args.check_ai,
        check_plagiarism: args.check_plagiarism,
        check_facts: args.check_facts,
        check_readability: args.check_readability,
        check_grammar: args.check_grammar,
        check_contentOptimizer: args.check_contentOptimizer,
        aiModelVersion: args.aiModelVersion,
      };
      if (args.storeScan !== undefined) body.storeScan = args.storeScan;

      return originalityRequest("POST", "/batch-scan", body);
    },
  },
  {
    name: "originality_scan_url",
    description:
      "Scan content from a URL. The API fetches the content from the provided URL and runs the same checks as a regular scan. Useful for analyzing published web pages.",
    inputSchema: z.object({
      url: z.string().describe("URL of the page to scan"),
      title: z.string().optional().describe("Identifier/label for the scan"),
      check_ai: z.boolean().describe("Enable AI detection"),
      check_plagiarism: z.boolean().describe("Enable plagiarism detection"),
      check_facts: z.boolean().describe("Enable fact checking"),
      check_readability: z.boolean().describe("Enable readability analysis"),
      check_grammar: z.boolean().describe("Enable grammar checking"),
      check_contentOptimizer: z
        .boolean()
        .describe("Enable SEO optimization analysis"),
      aiModelVersion: z
        .enum(["lite", "turbo", "multilang", "lite-102", "academic"])
        .describe("AI detection model to use"),
      optimizerQuery: z
        .string()
        .optional()
        .describe("Target keyword/phrase for SEO analysis"),
      optimizerCountry: z
        .string()
        .optional()
        .describe('Country for SEO analysis (e.g. "United States")'),
      optimizerDevice: z
        .enum(["desktop", "mobile"])
        .optional()
        .describe("Device type for SEO analysis"),
      optimizerPublishingDomain: z
        .string()
        .optional()
        .describe("Website URL for contextual SEO analysis"),
      storeScan: z
        .boolean()
        .optional()
        .describe("Whether to persist results for later retrieval"),
      excludedUrls: z
        .array(z.string())
        .optional()
        .describe("URLs to exclude from plagiarism checks"),
    }),
    handler: async (args: {
      url: string;
      title?: string;
      check_ai: boolean;
      check_plagiarism: boolean;
      check_facts: boolean;
      check_readability: boolean;
      check_grammar: boolean;
      check_contentOptimizer: boolean;
      aiModelVersion: string;
      optimizerQuery?: string;
      optimizerCountry?: string;
      optimizerDevice?: string;
      optimizerPublishingDomain?: string;
      storeScan?: boolean;
      excludedUrls?: string[];
    }) => {
      const body: Record<string, unknown> = {
        url: args.url,
        check_ai: args.check_ai,
        check_plagiarism: args.check_plagiarism,
        check_facts: args.check_facts,
        check_readability: args.check_readability,
        check_grammar: args.check_grammar,
        check_contentOptimizer: args.check_contentOptimizer,
        aiModelVersion: args.aiModelVersion,
      };
      if (args.title !== undefined) body.title = args.title;
      if (args.optimizerQuery !== undefined)
        body.optimizerQuery = args.optimizerQuery;
      if (args.optimizerCountry !== undefined)
        body.optimizerCountry = args.optimizerCountry;
      if (args.optimizerDevice !== undefined)
        body.optimizerDevice = args.optimizerDevice;
      if (args.optimizerPublishingDomain !== undefined)
        body.optimizerPublishingDomain = args.optimizerPublishingDomain;
      if (args.storeScan !== undefined) body.storeScan = args.storeScan;
      if (args.excludedUrls !== undefined)
        body.excludedUrls = args.excludedUrls;

      return originalityRequest("POST", "/scan-url", body);
    },
  },
  {
    name: "originality_get_scan_results",
    description:
      "Retrieve previously stored scan results by scan ID. Only works for scans that had storeScan set to true.",
    inputSchema: z.object({
      scanId: z
        .string()
        .describe("The privateID of the scan to retrieve results for"),
    }),
    handler: async (args: { scanId: string }) => {
      return originalityRequest("GET", "/scan-results", undefined, {
        scanId: args.scanId,
      });
    },
  },
];
