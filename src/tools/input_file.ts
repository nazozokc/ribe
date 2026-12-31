import { readFile, stat, writeFile } from "node:fs/promises";

export const input_file = async (
  filepath: string,
  input: string,
): Promise<string | undefined> => {
  try {
    const fileread = await stat(filepath);
    if (fileread.isDirectory()) {
      return undefined;
    }

    await writeFile(filepath, input, "utf-8");
  } catch (error) {
    return undefined;
  }
};
