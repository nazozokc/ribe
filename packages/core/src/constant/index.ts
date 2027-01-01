import { join } from "node:path";
import { homedir } from "node:os";

export const MCP_DIR = join(homedir(), ".ribe", "mcp.json");

export type McpType = {};
export type SettingType = {};
