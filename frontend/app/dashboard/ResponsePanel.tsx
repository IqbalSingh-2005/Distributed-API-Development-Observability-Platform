"use client";

import type {
  AssertionItem,
  KeyValueRow,
  ResponseTabId,
  SendState,
} from "./types";

interface ExecutedResponse {
  status: number;
  statusText: string;
  duration: string;
  headers: KeyValueRow[];
  body: Record<string, unknown> | null;
  assertions: AssertionItem[];
}

interface ResponsePanelProps {
  activeTab: ResponseTabId;
  onTabChange: (tab: ResponseTabId) => void;
  sendState: SendState;
  response: ExecutedResponse | null;
  footnote: string;
  shortcut: string;
}

export function ResponsePanel({
  activeTab,
  onTabChange,
  sendState,
  response,
  footnote,
  shortcut,
}: ResponsePanelProps) {
  const tabs: Array<{ id: ResponseTabId; label: string }> = [
    { id: "body", label: "Body" },
    { id: "headers", label: "Response Headers" },
    { id: "tests", label: "Test Results" },
  ];

  const bodyString =
    response?.body !== null && response?.body !== undefined
      ? JSON.stringify(response.body, null, 2)
      : "";

  const statusToneClass =
    sendState === "sending"
      ? "bg-accent/12 text-accent-bright"
      : !response
        ? "bg-surface-2 text-text-secondary"
        : response.status < 400
          ? "bg-ok/12 text-ok"
          : "bg-err/12 text-err";

  return (
    <>
      <div
        aria-live="polite"
        className="mt-1.5 border border-border-default rounded-[8px] bg-canvas overflow-hidden flex-1 min-h-[180px] flex flex-col"
      >
        <div className="shrink-0 flex items-center justify-between gap-3 px-3 py-2 bg-subtle border-b border-border-subtle flex-wrap">
          <div
            role="tablist"
            aria-label="Response views"
            className="flex items-center gap-3"
          >
            {tabs.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onTabChange(tab.id)}
                  className={`border-0 bg-transparent py-0.5 text-[0.78rem] font-medium border-b-[1.5px] cursor-pointer transition-colors duration-150 ${
                    isActive
                      ? "text-text-primary border-accent-bright"
                      : "text-text-muted border-transparent hover:text-text-primary"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 font-mono tabular-nums text-[0.76rem] text-text-muted">
            <span
              className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[0.72rem] font-medium whitespace-nowrap font-mono tabular-nums border border-transparent ${statusToneClass}`}
            >
              {sendState === "sending"
                ? "Executing"
                : response
                  ? response.statusText
                  : "Ready"}
            </span>
            {response && sendState !== "sending" && (
              <>
                <span>{response.duration}</span>
                <span>{bodyString.length} B</span>
              </>
            )}
          </div>
        </div>

        <pre className="m-0 p-3 flex-1 font-mono text-[0.78rem] leading-[1.65] text-text-secondary overflow-auto">
          {!response ? (
            "Press Send to simulate executing this request in the selected environment."
          ) : activeTab === "body" ? (
            bodyString || (
              <span className="text-text-muted">
                ({response.statusText} — empty response body)
              </span>
            )
          ) : activeTab === "headers" ? (
            response.headers.map((h, i) => (
              <span key={`${h.key}-${i}`}>
                <span className="text-accent-bright">{h.key}</span>: {h.value}
                {i < response.headers.length - 1 ? "\n" : null}
              </span>
            ))
          ) : (
            response.assertions.map((a, i) => (
              <span key={a.rule}>
                <span className={a.pass ? "text-ok" : "text-err"}>
                  [{a.pass ? "PASS" : "FAIL"}]
                </span>{" "}
                {a.rule} <span className="text-text-dim">— {a.message}</span>
                {i < response.assertions.length - 1 ? "\n" : null}
              </span>
            ))
          )}
        </pre>
      </div>

      <div className="shrink-0 flex justify-between items-center gap-3 mt-2.5 text-[0.76rem] text-text-muted flex-wrap">
        <span>{footnote}</span>
        <span className="font-mono">{shortcut}</span>
      </div>
    </>
  );
}
