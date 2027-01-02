import matter from "gray-matter";
import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { SKILL_DIR, skillHeaderSchema, type returnskillType } from "./type";

export const readskills = async (): Promise<returnskillType[] | undefined> => {
  try {
    const readskillDir = await readdir(SKILL_DIR);
    const returnparams = [];

    for (const skillfolder of readskillDir) {
      const dir = join(SKILL_DIR, skillfolder, "SKILL.md");
      const challengeaccess = await stat(dir);

      if (!challengeaccess.isDirectory()) continue;

      const mdmatter = matter.read(dir);
      const parse = skillHeaderSchema.safeParse(mdmatter);
      if (!parse.success) {
        return undefined;
      }

      returnparams.push({
        name: parse.data.name,
        description: parse.data.description,
        dir,
      });
    }

    return returnparams;
  } catch (error) {
    return undefined;
  }
};
