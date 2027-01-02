import matter from "gray-matter";
import { readdir } from "node:fs/promises";

export const readskills = async (): Promise<void> => {
  const readskill = await readdir();
};
