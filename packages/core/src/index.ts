#!/usr/bin/env node

import { cli, define } from "gunshi";
import { text, updateSettings } from "@clack/prompts";
import { agenthernes } from "../../agent/src/agent-loop.ts";

const mainCommand = define({
  name: "ribe",

  run: async () => {
    updateSettings({ withGuide: false });
    let count: number = 0;
    const history = [];

    while (true) {
      let res: string;
      const input = await text({
        message: ">>>",
        withGuide: true,
      });

      if (typeof input !== "string") {
        return;
      }

      if (count === 0) {
        res = input;
      } else {
        const inputwithhistory = {
          history,
          input,
        };

        res = inputwithhistory;
      }

      const response = await agenthernes(res);
      count++;

      history.push(response);
      continue;
    }
  },
});

await cli(process.argv.slice(2), mainCommand);
