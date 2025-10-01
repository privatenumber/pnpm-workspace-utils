import { createJiti } from "../../../node_modules/.pnpm/jiti@2.6.0/node_modules/jiti/lib/jiti.mjs";

const jiti = createJiti(import.meta.url, {
  "interopDefault": true,
  "alias": {
    "eslint-plugin-pnpm": "/Users/osame/Developer/github/antfu/pnpm-workspace-utils/packages/eslint-plugin-pnpm"
  },
  "transformOptions": {
    "babel": {
      "plugins": []
    }
  }
})

/** @type {import("/Users/osame/Developer/github/antfu/pnpm-workspace-utils/packages/eslint-plugin-pnpm/src/index.js")} */
const _module = await jiti.import("/Users/osame/Developer/github/antfu/pnpm-workspace-utils/packages/eslint-plugin-pnpm/src/index.ts");

export default _module?.default ?? _module;
export const plugin = _module.plugin;
export const configs = _module.configs;