import { z } from "zod";

export const inputSchema = z.object({
  history: z.array(z.string()).optional(),
  message: z.string(),
});

export type agentInputType = z.infer<typeof inputSchema>;
