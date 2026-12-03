import {buildFrontendPlugin} from "../.dependencies/sdk/tooling/frontend-plugin-build.mjs";
await buildFrontendPlugin({
  role: "note",
  task: "A05",
  label: "note",
  receipt: "note-manager-build",
  wrapper: "build-note-manager-plugin.mjs",
  manifestExport: "noteManagerManifest",
  nativeCapabilities: [],
});
