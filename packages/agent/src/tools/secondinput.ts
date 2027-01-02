import { text } from "@clack/prompts";

type inputType = {
  message: string;
};

export const secondinput = async ({ message }: inputType): Promise<string> => {
  const content = await text({
    message,
    withGuide: true,
  });

  if (typeof content !== "string") {
    throw new Error("User Input");
  }

  return content;
};
