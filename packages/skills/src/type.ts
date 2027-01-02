import { join } from "node:path";
import { homedir } from "node:os";
import { z } from "zod";

export const SKILL_DIR = join(homedir(), ".agents", "skills");

export const skillHeaderSchema = z.object({
  name: z.string(),
  description: z.string(),
});

export type returnskillType = {
  name: string;
  description: string;
  dir: string;
};
