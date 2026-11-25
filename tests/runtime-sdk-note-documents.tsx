import {createElement, type ReactNode} from "react";

/**
 * Bare note-manager unit tests do not boot the Workbench renderer. The packed
 * SDK intentionally contains declaration-only runtime values; Electron
 * supplies them through `/sdk/v1`. This adapter keeps that boundary explicit
 * without adding a second editor or storage implementation to the SDK.
 */
export function PageLinkBlock(props: {readonly title: string; readonly onOpen: () => void; readonly onKeyDown?: (event: React.KeyboardEvent<HTMLElement>) => void; readonly disabled?: boolean; readonly appearance?: "plain" | "reference"; readonly navigationLabel?: string}): React.JSX.Element {
  return createElement("button", {type: "button", className: `page-link-block ${props.appearance ?? "reference"}`, disabled: props.disabled, "aria-label": props.navigationLabel ?? `打开笔记：${props.title}`, onClick: props.onOpen, onKeyDown: props.onKeyDown}, props.title);
}
export function CoreNoteWorkspace(props: {readonly children?: ReactNode}): React.JSX.Element { return createElement(React.Fragment, null, props.children); }
export function CoreNoteWorkspaceHost(props: {readonly children?: ReactNode}): React.JSX.Element { return createElement(React.Fragment, null, props.children); }
export function useCoreNoteWorkspaceHost(): undefined { return undefined; }
export function NoteDocumentView(): null { return null; }
export function NoteDocumentPending(): null { return null; }
export function useNotesShortcuts(): void { /* host-only */ }
export function useNoteLifecycleNotice(): void { /* host-only */ }
export function noteContextCandidate(): never { throw new Error("TEST_NOTE_CONTEXT_HOST_REQUIRED"); }
export function requestReadingNotePanelTransfer(): Promise<boolean> { return Promise.resolve(false); }
export function reportNoteCreationError(): void { /* host-only */ }
export function clearNoteRecoveryDraft(): void { /* host-only */ }
