import { homedir } from "node:os";
import { join } from "node:path";

export type McpType = {
  name: string;
  description: string;
  url: string;
};

export const MCP_DIR = join(homedir(), ".ribe", "mcp.json");
