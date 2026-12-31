import { get_file } from "./tools/get_file";
import { input_file } from "./tools/input_file";

export type toolclass = "get_file" | "input_file";

type toolsclass = {
  toolname: toolclass;
  filepath?: string;
  input?: string;
};

export const tools = [
  {
    name: "get_file",
    description: "指定したファイルの内容を取得する",
    input_schema: {
      type: "object",
      properties: {
        filePath: {
          type: "string",
          description: "ファイルのパス",
        },
      },
      required: ["filePath"],
    },
  },
  {
    name: "input_file",
    description: "指定したファイルに書き込む",
    input_schema: {
      type: "object",
      properties: {
        filePath: {
          type: "string",
          description: "ファイルのパス",
        },

        input: {
          type: "string",
          description: "ファイルの書き込む内容",
        },
      },
      required: ["filePath", "input"],
    },
  },
];

export const executeTools = async ({
  toolname,
  filepath,
  input,
}: toolsclass): Promise<string | undefined> => {
  switch (toolname) {
    case "get_file":
      const get = await get_file(filepath!);

      if (get === undefined) {
        return undefined;
      }

      return get;
      break;
    case "input_file":
      const inputs = await input_file(filepath!, input!);

      if (inputs === undefined) {
        return undefined;
      }

      return input;
      break;
  }
};
