import { readFile, writeFile, access } from "node:fs/promises";
import { type edit_file_type } from "../tool.ts";

export const edit_file = async ({
  path,
  oldText,
  newText,
}: edit_file_type): Promise<string> => {
  const check = await access(path);

  if (check === undefined) {
    await writeFile(path, "", "utf-8");
  }

  const content = await readFile(path, "utf-8");

  if (!content.includes(oldText)) {
    throw new Error(`oldText not found: ${path}`);
  }

  const replace = content.replace(oldText, newText);

  await writeFile(path, replace, "utf-8");

  return "success";
};
