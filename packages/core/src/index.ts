#!/usr/bin/env node

import { cli, define } from "gunshi";
import { text, updateSettings } from "@clack/prompts";
import { agenthernes } from "../../agent/src/agent-loop.ts";
import { type agentInputType } from "../../agent/src/schema.ts";

const mainCommand = define({
  name: "ribe",

  run: async () => {
    updateSettings({ withGuide: false });
    let count: number = 0;
    const history: string[] = [];

    while (true) {
      const input = await text({
        message: ">>>",
        withGuide: true,
      });

      if (typeof input !== "string") {
        return;
      }

      if (count === 0) {
        const response = await agenthernes({
          history,
          input,
        });

        history.push(response);
      } else {
      }

      count++;

      continue;
    }
  },
});

await cli(process.argv.slice(2), mainCommand);
