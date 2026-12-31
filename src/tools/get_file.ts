import { readFile } from "node:fs/promises";

export const get_file = async (
  filepath: string,
): Promise<string | undefined> => {
  const file = readFile(filepath, "utf-8");

  if (!file) {
    return undefined;
  }

  return file;
};
