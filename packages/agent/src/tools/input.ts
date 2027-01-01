import { text } from "@clack/prompts";

export const input = async (message: string): Promise<string> => {
  const content = await text({
    message,
    withGuide: true,
  });

  if (typeof content !== "string") {
    throw new Error("User Input");
  }

  return content;
};
