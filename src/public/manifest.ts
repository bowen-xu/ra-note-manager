import type {BuiltinPluginManifest} from "@research-assistant/workbench-sdk";

/** Pure build and application declaration; importing it cannot load the workspace. */
export const noteManagerManifest = {
  id: "note_manager",
  apiVersion: 1,
  displayName: "笔记管理",
  description: "在工作台中组织、搜索和管理笔记。",
  contributes: {
    views: [{id: "notes", title: "笔记", icon: "notebook-text", priority: 200}],
  },
  activationEvents: ["onView:notes"],
  dependencies: { required: [], optional: [{ id: "writing_projects", apiVersion: 1 }] },
  provides: [{ id: "notes.management", version: 1 }],
  consumes: {
    required: ["core.workbench", "core.notes", "core.notes.workspace-host", "core.editor", "core.hbs", "core.agent", "core.agent.tools", "core.resources", "core.platform", "core.platform.confirmation"]
      .map(id => ({ id, version: 1, provider: "core" })),
    optional: [{ id: "writing.note-catalog", version: 1, provider: "writing_projects" },
      ...["core.agent.skills", "core.agent.mcp"].map(id => ({id, version: 1, provider: "core"}))],
  },
} as const satisfies BuiltinPluginManifest;
