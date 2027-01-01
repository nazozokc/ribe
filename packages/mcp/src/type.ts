import { homedir } from "node:os";
import { join } from "node:path";
import { z } from "zod";

export const McpTypeSchema = z.object({
  name: z.string(),
  description: z.string(),
  url: z.string(),
  required: z.string(),
});

export type McpType = z.infer<typeof McpTypeSchema>;

export const MCP_DIR = join(homedir(), ".ribe", "mcp.json");

export type McpData = {
  type: string;
  server_label: string;
  server_description: string;
  server_url: string;
  require_approval: string;
};
