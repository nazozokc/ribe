#!/usr/bin/env node

import { cli, define } from "gunshi";
import { text, updateSettings } from "@clack/prompts";
import { agenthernes } from "@ribe/agent";

const mainCommand = define({
  name: "ribe",

  run: async () => {
    updateSettings({ withGuide: false });
    const history: string[] = [];

    while (true) {
      const input = await text({
        message: ">>>",
        withGuide: true,
      });

      if (typeof input !== "string") {
        return;
      }

      const response = await agenthernes({
        history,
        message: input,
      });

      history.push(response);

      continue;
    }
  },
});

await cli(process.argv.slice(2), mainCommand);
