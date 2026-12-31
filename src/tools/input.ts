import { text } from "@clack/prompts";

export const input = async (): Promise<string> => {
  const content = await text({
    message: "prease Input",
    withGuide: true,
  });

  if (typeof content !== "string") {
    throw new Error("User Input");
  }

  return content;
};
