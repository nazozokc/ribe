import { readFile } from "node:fs/promises";
import { MCP_DIR, McpTypeSchema, type McpType } from "./type";

export const mcp = async (): Promise<void> => {
  const content = await readFile(MCP_DIR, "utf-8");

  const parse = JSON.parse(content);
  const schemaCheck = McpTypeSchema.safeParse(parse);

  if (!schemaCheck.success) {
    throw new Error(`mcp server config file error ${schemaCheck.error}`);
  }
};
