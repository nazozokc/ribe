import { edit_file } from "./tools/edit_file";
import { get_file } from "./tools/get_file";
import { input } from "./tools/input";

type executeType =
  | {
      name: "edit_file";
      arg: Parameters<typeof edit_file>[0];
    }
  | {
      name: "read_file";
      arg: Parameters<typeof get_file>[0];
    }
  | {
      name: "input";
      arg: Parameters<typeof input>[0];
    };

export const executeTools = async ({
  name,
  arg,
}: executeType): Promise<string> => {
  switch (name) {
    case "edit_file":
      return await edit_file(arg);

    case "read_file":
      return await get_file(arg);

    case "input":
      return await input(arg);
  }
};
