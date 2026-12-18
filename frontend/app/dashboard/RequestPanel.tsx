"use client";

import { KeyValueEditor } from "./KeyValueEditor";
import type {
  AssertionItem,
  HttpMethod,
  KeyValueRow,
  RequestTabId,
  SendState,
} from "./types";

interface RequestPanelProps {
  methods: ReadonlyArray<HttpMethod>;
  methodColor: Record<string, string>;
  method: HttpMethod;
  onMethodChange: (nextMethod: HttpMethod) => void;
  url: string;
  onUrlChange: (nextUrl: string) => void;
  resolvedUrl: string;
  activeEnvLabel: string;
  sendState: SendState;
  onSend: () => void;
  activeTab: RequestTabId;
  onTabChange: (nextTab: RequestTabId) => void;
  params: KeyValueRow[];
  onParamsChange: (next: KeyValueRow[]) => void;
  headers: KeyValueRow[];
  onHeadersChange: (next: KeyValueRow[]) => void;
  body: string;
  onBodyChange: (next: string) => void;
  auth: KeyValueRow[];
  onAuthChange: (next: KeyValueRow[]) => void;
  assertions: ReadonlyArray<AssertionItem>;
  resolveVars: (input: string) => string;
}

export function RequestPanel({
  methods,
  methodColor,
  method,
  onMethodChange,
  url,
  onUrlChange,
  resolvedUrl,
  activeEnvLabel,
  sendState,
  onSend,
  activeTab,
  onTabChange,
  params,
  onParamsChange,
  headers,
  onHeadersChange,
  body,
  onBodyChange,
  auth,
  onAuthChange,
  assertions,
  resolveVars,
}: RequestPanelProps) {
  const tabs: Array<{ id: RequestTabId; label: string; count?: number }> = [
    { id: "params", label: "Params", count: params.length },
    { id: "headers", label: "Headers", count: headers.length },
    { id: "body", label: "Body" },
    { id: "auth", label: "Authorization" },
    { id: "assertions", label: "Assertions", count: assertions.length },
  ];

  const progressWidth =
    sendState === "sending"
      ? "w-[85%] bg-accent duration-300"
      : sendState === "done"
        ? "w-full bg-ok duration-150"
        : "w-0 bg-accent duration-200";

  return (
    <>
      {/* URL bar */}
      <div className="flex flex-col sm:flex-row gap-2 items-stretch">
        <div className="flex-1 min-w-0 flex items-center border border-border-default focus-within:border-accent rounded-[6px] bg-canvas overflow-hidden transition-colors duration-150">
          <select
            aria-label="HTTP method"
            value={method}
            onChange={(e) => onMethodChange(e.target.value as HttpMethod)}
            className={`h-[38px] px-2.5 border-0 border-r border-border-default bg-surface-2 font-mono text-[0.78rem] font-medium cursor-pointer ${
              methodColor[method] ?? "text-text-primary"
            }`}
          >
            {methods.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <input
            type="text"
            aria-label="Request URL"
            value={url}
            onChange={(e) => onUrlChange(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                onSend();
              }
            }}
            className="flex-1 min-w-0 h-[38px] px-3 border-0 bg-transparent text-text-primary font-mono text-[0.82rem] focus:outline-none"
          />
        </div>

        <button
          type="button"
          disabled={sendState === "sending"}
          onClick={onSend}
          className="inline-flex items-center justify-center h-[38px] px-4 rounded-[6px] border border-accent bg-accent hover:bg-accent-hover hover:border-accent-hover disabled:opacity-70 disabled:cursor-wait text-white text-[0.9rem] font-medium whitespace-nowrap cursor-pointer transition-colors duration-150"
        >
          {sendState === "sending" ? "Sending…" : "Send"}
        </button>
      </div>

      {/* Resolved URL strip */}
      <div
        aria-label="Resolved target URL"
        className="flex items-center justify-between gap-3 mt-2 px-2.5 py-[5px] rounded-[4px] bg-subtle border border-border-subtle font-mono text-[0.74rem] text-text-muted overflow-x-auto"
      >
        <span className="whitespace-nowrap">
          Resolved:{" "}
          <span className="text-text-secondary">{resolvedUrl}</span>
        </span>
        <span className="text-accent-bright whitespace-nowrap">
          env: {activeEnvLabel}
        </span>
      </div>

      {/* Progress divider */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-border-subtle mt-2.5 overflow-hidden rounded-[2px]"
      >
        <div
          className={`h-full transition-[width] ease-[cubic-bezier(0.16,1,0.3,1)] ${progressWidth}`}
        />
      </div>

      {/* Request tabs */}
      <div
        role="tablist"
        aria-label="Request configuration"
        className="flex items-center gap-1 border-b border-border-subtle overflow-x-auto mt-2.5"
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
              className={`inline-flex items-center gap-1.5 px-2.5 py-2 border-0 border-b-2 text-[0.82rem] font-medium whitespace-nowrap bg-transparent cursor-pointer transition-colors duration-150 ${
                isActive
                  ? "text-text-primary border-accent"
                  : "text-text-muted border-transparent hover:text-text-primary"
              }`}
            >
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className="font-mono tabular-nums text-[0.7rem] px-[5px] py-px rounded-[4px] bg-surface-2 text-text-secondary">
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active request tab panel */}
      <div
        role="tabpanel"
        className="min-h-[110px] max-h-[210px] overflow-y-auto py-2.5 font-mono text-[0.78rem]"
      >
        {activeTab === "params" && (
          <KeyValueEditor
            rows={params}
            onChange={onParamsChange}
            resolveValue={resolveVars}
            emptyMessage="No query parameters configured."
          />
        )}

        {activeTab === "headers" && (
          <KeyValueEditor
            rows={headers}
            onChange={onHeadersChange}
            resolveValue={resolveVars}
            emptyMessage="No custom headers configured."
          />
        )}

        {activeTab === "body" && (
          <textarea
            aria-label="Request JSON body"
            value={body}
            onChange={(e) => onBodyChange(e.target.value)}
            placeholder={
              method === "GET" || method === "DELETE"
                ? `${method} requests usually do not carry a payload body.`
                : '{\n  "key": "value"\n}'
            }
            rows={5}
            className="w-full min-h-[100px] p-2.5 rounded-[6px] border border-border-subtle bg-canvas text-text-secondary font-mono text-[0.78rem] leading-[1.6] focus:border-accent focus:outline-none resize-y"
          />
        )}

        {activeTab === "auth" && (
          <KeyValueEditor
            rows={auth}
            onChange={onAuthChange}
            resolveValue={resolveVars}
            emptyMessage="No authentication configured."
          />
        )}

        {activeTab === "assertions" && (
          <div className="divide-y divide-border-subtle">
            {assertions.map((item) => (
              <div
                key={item.rule}
                className="flex justify-between items-center px-2 py-1.5"
              >
                <span className="text-text-primary">{item.rule}</span>
                <span className="text-text-muted text-[0.72rem]">assert</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
