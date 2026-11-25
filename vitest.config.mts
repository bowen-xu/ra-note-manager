import {defineConfig} from "vitest/config";
import production from "./vite.config.ts";
import {existsSync} from "node:fs";
import {fileURLToPath, pathToFileURL} from "node:url";
import path from "node:path";
import type {Plugin} from "vitest/config";
const toolingPath = fileURLToPath(new URL("./.dependencies/sdk/tooling/runtime-sdk-tests.mjs", import.meta.url));
let runtimeSdkTestPlugin: ((paths: (id: string) => string) => Plugin) | undefined;
if (existsSync(toolingPath)) {
  const module = await import(pathToFileURL(toolingPath).href) as {readonly runtimeSdkTestPlugin: (paths: (id: string) => string) => Plugin};
  runtimeSdkTestPlugin = module.runtimeSdkTestPlugin;
}
const paths = (production.build!.rolldownOptions!.output as {paths: (id: string) => string}).paths;
const plugins = runtimeSdkTestPlugin === undefined ? [] : [runtimeSdkTestPlugin(paths)];
const testRuntimeFacade = path.resolve(fileURLToPath(new URL("./tests/runtime-sdk-note-documents.tsx", import.meta.url)));
export default defineConfig({plugins, resolve: process.env.RA_WORKBENCH_SDK_DIRECTORY === undefined ? {
  alias: [{find: "@research-assistant/workbench-sdk/note-documents", replacement: testRuntimeFacade}],
} : undefined, test: {
  exclude: ["preview/**", "artifacts/**", ".cache/**", "**/node_modules/**", ".tmp/**", ".dependencies/**", "build/**"],
  execArgv: process.allowedNodeEnvironmentFlags.has("--no-experimental-webstorage") ? ["--no-experimental-webstorage"] : [],
}});
