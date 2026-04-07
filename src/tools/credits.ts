import { z } from "zod";
import { originalityRequest } from "../client.js";

export const creditTools = [
  {
    name: "originality_get_credit_balance",
    description:
      "Retrieve the current account credit balance. Use this to check how many credits are available before running scans.",
    inputSchema: z.object({}),
    handler: async (_args: Record<string, never>) => {
      return originalityRequest("GET", "/credit-balance");
    },
  },
];
