import { writeFile } from "node:fs/promises";

type create_file_type = {
  path: string;
  newText: string;
};

export const create_file = async ({
  path,
  newText,
}: create_file_type): Promise<string> => {
  await writeFile(path, newText, "utf-8");

  return "success";
};
