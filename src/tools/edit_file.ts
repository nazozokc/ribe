import { readFile, writeFile } from "node:fs/promises";
import { type edit_file_type } from "../tool.ts";

export const edit_file = async ({
  path,
  oldText,
  newText,
}: edit_file_type): Promise<string> => {
  try {
    const content = await readFile(path, "utf-8");

    const replace = content.replace(oldText, newText);

    await writeFile(path, replace, "utf-8");

    return "success";
  } catch (error) {
    throw new Error("undefined");
  }
};
