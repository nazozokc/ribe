import { join } from "node:path";
import { homedir } from "node:os";

export const SKILL_DIR = join(homedir(), ".agent", "skills");
