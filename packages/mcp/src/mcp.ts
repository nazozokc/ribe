import { readFile, access } from "node:fs/promises";
import { MCP_DIR, McpTypeSchema, type McpData, type McpType } from "./type";

export const mcp = async (): Promise<McpData[] | undefined> => {
  try {
    await access(MCP_DIR);
    const content = await readFile(MCP_DIR, "utf-8");
    const outputdata = [];

    const parse: McpType[] = JSON.parse(content);
    for (const data of parse) {
      const schemaCheck = McpTypeSchema.safeParse(data);

      if (!schemaCheck.success) {
        throw new Error(`mcp server config file error ${schemaCheck.error}`);
      }

      const object = {
        type: "mcp",
        server_label: schemaCheck.data.name,
        server_description: schemaCheck.data.description,
        server_url: schemaCheck.data.url,
        require_approval: schemaCheck.data.required,
      };

      outputdata.push(object);
    }

    return outputdata as McpData[];
  } catch (error) {
    return undefined;
  }
};
