// @vitest-environment happy-dom
import {act} from "react";
import {createRoot} from "react-dom/client";
import {afterEach, expect, it} from "vitest";
import {PageLinkBlock} from "@research-assistant/workbench-sdk/note-documents";

let root: ReturnType<typeof createRoot> | undefined;
let host: HTMLDivElement | undefined;

afterEach(async () => {
  if (root) await act(async () => root?.unmount());
  root = undefined;
  host?.remove();
  host = undefined;
});

it("keeps the note documents facade importable in a bare plugin test", async () => {
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  await act(async () => root?.render(<PageLinkBlock title="测试笔记" onOpen={() => undefined} appearance="plain" />));
  expect(host.querySelector(".page-link-block")?.textContent).toBe("测试笔记");
});
