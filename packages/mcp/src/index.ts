import { readFile } from "node:fs/promises";

export const mcp = async (): Promise<cvoid> => {
  const settingsRead = await readFile();
};
