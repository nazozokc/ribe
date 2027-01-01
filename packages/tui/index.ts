#!/usr/bin/env node

import { cli, define } from "gunshi";
import { text, updateSettings } from "@clack/prompts";
import { agenthernes } from "../core/src/index.ts";

const mainCommand = define({
  name: "ribe",

  run: async () => {
    updateSettings({ withGuide: false });

    const name = await text({
      message: ">>>",
      withGuide: true,
    });

    if (typeof name !== "string") {
      return;
    }

    await agenthernes(name);
  },
});

await cli(process.argv.slice(2), mainCommand);
