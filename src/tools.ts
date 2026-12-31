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
