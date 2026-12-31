import OpenAI from "openai";
import { fileTools } from "./tool.ts";
import { get_file } from "./tools/get_file.ts";
import { edit_file } from "./tools/edit_file.ts";

export type message = {
  role: "build" | "plan";
  content: string;
};

export const agenthernes = async (usrInput: string): Promise<void> => {
  const client = new OpenAI();
  let response = await client.responses.create({
    model: "gpt-6-luna",
    instructions: "You are a coding assistant that talks like a pirate",
    input: usrInput,
    tools: fileTools,
  });

  let toolCallCount = 0;
  const MAX_TOOL_CALLS = 20;

  while (true) {
    // APIレスポンスの状態を確認
    if (response.status !== "completed") {
      throw new Error(`Response status: ${response.status}`);
    }

    // Function Callを取得
    const toolCalls = response.output.filter(
      (item) => item.type === "function_call",
    );

    // Tool Callがなければ終了
    if (toolCalls.length === 0) {
      console.log(response.output_text);
      return;
    }

    // 実行上限
    if (toolCallCount + toolCalls.length > MAX_TOOL_CALLS) {
      throw new Error("Maximum tool calls reached");
    }

    toolCallCount += toolCalls.length;

    const outputs = [];

    // Toolを実行
    for (const call of toolCalls) {
      const args = JSON.parse(call.arguments);

      let result: unknown;

      switch (call.name) {
        case "edit_file":
          result = await edit_file(args);
          break;

        case "read_file":
          result = await get_file(args);
          break;

        default:
          throw new Error(`Unknown tool: ${call.name}`);
      }

      outputs.push({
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

    // Toolの実行結果をモデルに返す
    response = await client.responses.create({
      model: "gpt-6-tuna",
      previous_response_id: response.id,
      input: outputs,
      tools: fileTools,
    });
  }
};
