import { execa } from "execa";

type BashParams = {
  command: string;
  cwd: string;
};

type bashstd = {
  stdout: string;
  stderr: string;
  exitCode?: number;
};

export const bash = async ({
  command,
  cwd = process.cwd(),
}: BashParams): Promise<bashstd> => {
  const result = await execa({
    shell: "/bin/bash",
    cwd,
  })`${command}`;

  return {
    stdout: result.stdout,
    stderr: result.stderr,
    exitCode: result.exitCode,
  };
};
