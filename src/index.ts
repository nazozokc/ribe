#!/usr/bin/env node

import { cli, define } from "gunshi";
import { agenthernes } from "./agent-loop";

const mainCommand = define({
  name: "ribe",
  args: {
    quier: {
      type: "string",
      required: true,
    },
  },

  run: async (ctx) => {
    const { quier } = ctx.values;

    await agenthernes(quier);
  },
});

await cli(process.argv.slice(2), mainCommand);
