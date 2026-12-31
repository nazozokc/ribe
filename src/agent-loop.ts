import OpenAI from "openai";
import { fileTools } from "./tool";
import { edit_file } from "./tools/edit_file";
import { get_file } from "./tools/get_file";
import { text } from "@clack/prompts";
import { executeTools } from "./executeTool";

export const agenthernes = async (usrInput: string): Promise<void> => {
  const client = new OpenAI();
  let response = await client.responses.create({
    model: "gpt-6-luna",
    instructions: "You are assistant with code",
    input: usrInput,
    tools: fileTools,
  });

  const output = [];

  while (true) {
    if (response.status !== "completed") {
      throw new Error(`Response status: ${response.status}`);
    }

    const toolCalls = response.output.filter(
      (item) => item.type === "function_call",
    );

    if (toolCalls.length === 0) {
      console.log(response.output_text);
      return;
    }

    for (const call of toolCalls) {
      const arg = JSON.parse(call.arguments);

      const result = await executeTools(call.name, arg);

      output.push({
        type: "function_call_output" as const,
        call_id: call.call_id,
        output:
          result === undefined
            ? "success"
            : typeof result === "string"
              ? result
              : JSON.stringify(result),
      });
    }

    const otherInput = await text({
      message: ">>>",
      withGuide: true,
    });

    if (typeof otherInput !== "string") {
      return;
    }
    response = await client.responses.create({
      model: "gpt-6-luna",
      previous_response_id: response.id,
      input: output,
      tools: fileTools,
    });
  }
};
