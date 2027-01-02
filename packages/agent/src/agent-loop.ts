import OpenAI from "openai";
import { fileTools } from "./tool";
import { edit_file } from "./tools/edit_file";
import { get_file } from "./tools/get_file";
import { create_file } from "./tools/create_file";
import { bash } from "./tools/bash";
import type { agentInputType } from "./schema";
import { secondinput } from "./tools/secondinput";

export const agenthernes = async ({
  history,
  message,
}: agentInputType): Promise<string> => {
  const client = new OpenAI();
  const usrInput: agentInputType = {
    history,
    message,
  };
  const input = JSON.stringify(usrInput, null, 2);

  let response = await client.responses.create({
    model: "gpt-6-luna",
    instructions: "You are assistant with code",
    input,
    tools: fileTools,
  });

  while (true) {
    const output = [];
    if (response.status !== "completed") {
      throw new Error(`Response status: ${response.status}`);
    }

    const toolCalls = response.output.filter(
      (item) => item.type === "function_call",
    );

    if (toolCalls.length === 0) {
      console.log(response.output_text);
      return response.output_text;
    }

    for (const call of toolCalls) {
      const arg = JSON.parse(call.arguments);

      let result: unknown;

      switch (call.name) {
        case "edit_file":
          result = await edit_file(arg);
          console.log(call.name);
          break;

        case "read_file":
          result = await get_file(arg);
          console.log(call.name);
          break;

        case "second_input":
          result = await secondinput(arg);
          console.log(call.name);
          break;

        case "create_file":
          result = await create_file(arg);
          console.log(call.name);
          break;

        case "execute_command":
          result = await bash(arg);
          console.log(call.name);
          break;

        default:
          throw new Error(`Unknown tool: ${call.name}`);
      }

      let results: string;

      if (result === undefined) {
        results = "success";
      } else if (typeof result === "string") {
        results = result;
      } else {
        results = JSON.stringify(result);
      }

      output.push({
        type: "function_call_output" as const,
        call_id: call.call_id,
        output: results,
      });
    }

    response = await client.responses.create({
      model: "gpt-6-luna",
      previous_response_id: response.id,
      instructions: "You are assistant with code",
      input: output,
      tools: fileTools,
    });
  }
};
