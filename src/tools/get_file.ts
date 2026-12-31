import { readFile } from "node:fs/promises";

export const get_file = async (path: string): Promise<string> => {
  const content = await readFile(path, "utf-8");

  return content;
};
