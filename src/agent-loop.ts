import OpenAI from "openai";
import { fileTools } from "./tool.ts";
import { get_file } from "./tools/get_file.ts";
import { edit_file } from "./tools/edit_file.ts";

export type message = {
  role: "build" | "plan";
  content: string;
};

export const agenthernes = async (usrInput: string): Promise<void> => {
  let max: number = 0;
  const client = new OpenAI({
    apiKey: process.env["OPENAI_API_KEY"],
  });

  let response = await client.responses.create({
    model: "gpt-6-luna",
    instructions: "You are a coding assistant that talks like a pirate",
    input: usrInput,
    tools: fileTools,
  });

  const output: any[] = [];

  while (true) {
    max = max + 1;
    const toolCalls = response.output.filter(
      (type) => type.type === "function_call",
    );

    if (toolCalls.length === 0) {
      console.log(...output);
      return;
    }

    if (response.status === "completed") {
      console.log(...output);
      return;
    }

    if ((max = 20)) {
      console.log(...output);
      return;
    }

    for (const call of toolCalls) {
      const args = JSON.parse(call.arguments);

      switch (call.name) {
        case "edit_file":
          await edit_file(args);
          break;

        case "read_file":
          await get_file(args);
          break;
      }
    }

    response = await client.responses.create({
      model: "gpt-6-luna",
      input: output,
    });
  }
};
