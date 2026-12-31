import { readFile } from "node:fs/promises";

type GetFile = {
  path: string;
};

export const get_file = async ({ path }: GetFile): Promise<string> => {
  const content = await readFile(path, "utf-8");

  return content;
};
