import type { OpenAI } from "openai";
import { mcp } from "@ribe/mcp";
import { readskills } from "@ribe/skills";

export type edit_file_type = {
  path: string;
  oldText: string;
  newText: string;
};

let mcptools;

const mcpexpand = await mcp();
if (mcpexpand === undefined) {
  mcptools = [];
} else {
  mcptools = mcpexpand;
}

const skillexpand = await readskills();
let skilltools;
if (skillexpand === undefined) {
  skilltools = [];
} else {
  skilltools = skillexpand.map((skill) => ({
    type: "shell",
    environment: {
      type: "local",
      skills: [
        {
          name: skill.name,
          description: skill.description,
          path: skill.dir,
        },
      ],
    },
  }));
}

export const fileTools: OpenAI.Responses.Tool[] = [
  ...mcptools,
  ...skilltools,
  {
    type: "function" as const,
    name: "edit_file",
    description: "Edit a specific section of a file",
    strict: true,
    parameters: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "Relative file path",
        },
        oldText: {
          type: "string",
          description: "Text to replace",
        },
        newText: {
          type: "string",
          description: "Replacement text",
        },
      },
      required: ["path", "oldText", "newText"],
      additionalProperties: false,
    },
  },

  {
    type: "function" as const,
    name: "read_file",
    description: "Read a specific section of a file",
    strict: true,
    parameters: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "Relative file path",
        },
      },
      required: ["path"],
      additionalProperties: false,
    },
  },

  {
    type: "function" as const,
    name: "second_input",
    description: "Please User Input",
    strict: true,
    parameters: {
      type: "object",
      properties: {
        message: {
          type: "string",
          description: "Please enter a question for the user",
        },
      },
      required: ["message"],
      additionalProperties: false,
    },
  },

  {
    type: "function" as const,
    name: "create_file",
    description: "create file",
    strict: true,
    parameters: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "Please enter a create file path",
        },
        newText: {
          type: "string",
          description: "enter a new text content",
        },
      },
      required: ["path", "newText"],
      additionalProperties: false,
    },
  },

  {
    type: "function" as const,
    name: "bash",
    description: "execute_command",
    strict: true,
    parameters: {
      type: "object",
      properties: {
        command: {
          type: "string",
          description: "input command",
        },
        cwd: {
          type: "string",
          description: "run command cwd",
        },
      },
      required: ["command", "cwd"],
      additionalProperties: false,
    },
  },
];
