"use client";

import { useEffect, useRef, useState } from "react";
import { Badge, HTTP_METHOD_TEXT, MethodBadge, type HttpMethod } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { JsonHighlight } from "@/components/ui/CodeBlock";
import { ChevronRightIcon } from "@/components/ui/Icons";
import { KeyValueTable } from "@/components/ui/KeyValueTable";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { cn } from "@/components/ui/cn";
import { ENVS, REQUESTS, type EnvKey, type SampleRequest } from "./data";

type SideTab = "collections" | "history";
type ReqTab = "params" | "headers" | "body" | "auth" | "assertions";
type ResTab = "body" | "headers" | "tests";

interface HistoryEntry {
  reqIdx: number;
  method: HttpMethod;
  status: number;
  time: string;
  resolvedUrl: string;
}

const FOLDERS: ReadonlyArray<SampleRequest["folder"]> = ["Orders", "Customers", "Auth"];
const METHODS: ReadonlyArray<HttpMethod> = ["GET", "POST", "PUT", "PATCH", "DELETE"];

export function ApiWorkbench() {
  const [envKey, setEnvKey] = useState<EnvKey>("dev");
  const [sideTab, setSideTab] = useState<SideTab>("collections");
  const [curReqIdx, setCurReqIdx] = useState<number>(0);
  const [urlInput, setUrlInput] = useState<string>(REQUESTS[0].url);
  const [reqTab, setReqTab] = useState<ReqTab>("params");
  const [resTab, setResTab] = useState<ResTab>("body");
  const [sendState, setSendState] = useState<"idle" | "sending" | "done">("idle");
  const [lastExecuted, setLastExecuted] = useState<SampleRequest | null>(REQUESTS[0]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [flashKey, setFlashKey] = useState<number>(0);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const currentReq = REQUESTS[curReqIdx];
  const activeEnv = ENVS[envKey];

  const resolveVars = (input: string) =>
    input
      .replace(/\{\{base_url\}\}/g, activeEnv.base)
      .replace(/\{\{access_token\}\}/g, activeEnv.token);

  const resolvedUrl = resolveVars(urlInput);

  const selectRequest = (idx: number) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    const next = REQUESTS[idx];
    setCurReqIdx(idx);
    setUrlInput(next.url);
    setSendState("idle");
    setLastExecuted(null);
  };

  const executeRequest = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setSendState("sending");

    timerRef.current = setTimeout(() => {
      const target = REQUESTS[curReqIdx];
      setSendState("done");
      setLastExecuted(target);
      setFlashKey((k) => k + 1);
      setHistory((prev) =>
        [
          {
            reqIdx: curReqIdx,
            method: target.method,
            status: target.status,
            time: target.time,
            resolvedUrl: resolveVars(urlInput),
          },
          ...prev,
        ].slice(0, 8)
      );
    }, 340);
  };

  const sidebarTabs: ReadonlyArray<TabItem<SideTab>> = [
    { id: "collections", label: "Collections" },
    { id: "history", label: `History (${history.length})` },
  ];

  const requestTabs: ReadonlyArray<TabItem<ReqTab>> = [
    { id: "params", label: "Params", count: currentReq.params.length },
    { id: "headers", label: "Headers", count: currentReq.headers.length },
    { id: "body", label: "Body" },
    { id: "auth", label: "Authorization" },
    { id: "assertions", label: "Assertions", count: currentReq.assertions.length },
  ];

  const responseTabs: ReadonlyArray<TabItem<ResTab>> = [
    { id: "body", label: "Body" },
    { id: "headers", label: "Response Headers" },
    { id: "tests", label: "Test Results" },
  ];

  const bodySize = lastExecuted?.resBody
    ? JSON.stringify(lastExecuted.resBody, null, 2).length
    : 0;

  return (
    <div className="mt-8 animate-rise-3">
      <div
        role="region"
        aria-label="Interactive API workspace preview"
        className="border border-border-default rounded-[12px] bg-surface-1 overflow-hidden shadow-[0_28px_64px_-32px_rgba(0,0,0,0.85)]"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-subtle border-b border-border-subtle text-[0.8rem] flex-wrap">
          <div className="flex items-center gap-2 text-text-secondary min-w-0 flex-wrap">
            <Badge tone="neutral" bordered className="text-text-muted">
              acme-commerce / orders-api
            </Badge>
            <Badge tone="ok" bordered className="bg-ok/6 border-ok/28">
              OpenAPI 3.1 synced
            </Badge>
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <label
              htmlFor="envSelect"
              className="inline-flex items-center gap-2 text-[0.78rem] text-text-muted"
            >
              Environment
              <select
                id="envSelect"
                aria-label="Active environment"
                value={envKey}
                onChange={(e) => setEnvKey(e.target.value as EnvKey)}
                className="bg-surface-2 text-text-primary border border-border-default hover:border-border-strong rounded-[4px] px-2 py-1 font-mono text-[0.76rem] cursor-pointer"
              >
                <option value="dev">Development</option>
                <option value="test">Testing</option>
                <option value="prod">Production</option>
              </select>
            </label>
          </div>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 min-[861px]:grid-cols-[240px_1fr] min-h-[460px]">
          {/* Sidebar */}
          <aside
            aria-label="Collections and history"
            className="bg-[#0e1116] border-b min-[861px]:border-b-0 min-[861px]:border-r border-border-subtle flex flex-col min-w-0 max-h-[210px] min-[861px]:max-h-none"
          >
            <Tabs
              variant="sidebar"
              ariaLabel="Sidebar view"
              items={sidebarTabs}
              value={sideTab}
              onChange={setSideTab}
            />

            {sideTab === "collections" ? (
              <div className="px-2 py-2.5 flex-1 overflow-y-auto">
                {FOLDERS.map((folder) => {
                  const folderReqs = REQUESTS.filter((r) => r.folder === folder);
                  return (
                    <details key={folder} open className="group">
                      <summary className="flex items-center gap-1.5 px-2 py-1.5 rounded-[4px] text-[0.82rem] font-medium text-text-secondary cursor-pointer select-none list-none hover:bg-surface-2 hover:text-text-primary [&::-webkit-details-marker]:hidden">
                        <ChevronRightIcon className="w-3 h-3 text-text-muted transition-transform duration-150 group-open:rotate-90" />
                        {folder}
                      </summary>
                      {folderReqs.map((req) => {
                        const active = req.id === curReqIdx;
                        return (
                          <button
                            key={req.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => selectRequest(req.id)}
                            className={cn(
                              "flex items-center gap-2 w-full pl-5 pr-2 py-1.5 mt-0.5 border-0 rounded-[4px] text-[0.81rem] text-left cursor-pointer transition-colors duration-130",
                              active
                                ? "bg-surface-3 text-text-primary"
                                : "bg-transparent text-text-muted hover:bg-surface-2 hover:text-text-primary"
                            )}
                          >
                            <MethodBadge method={req.method} />
                            <span className="truncate">{req.name}</span>
                          </button>
                        );
                      })}
                    </details>
                  );
                })}
              </div>
            ) : (
              <div className="px-2 py-2.5 flex-1 overflow-y-auto">
                {history.length === 0 ? (
                  <div className="px-2.5 py-3.5 text-[0.8rem] text-text-muted leading-normal">
                    Send a request to record method, resolved URL, status, and duration in session history.
                  </div>
                ) : (
                  history.map((item, idx) => (
                    <button
                      key={`${item.reqIdx}-${idx}`}
                      type="button"
                      onClick={() => {
                        selectRequest(item.reqIdx);
                        setSendState("sending");
                        timerRef.current = setTimeout(() => {
                          const target = REQUESTS[item.reqIdx];
                          setSendState("done");
                          setLastExecuted(target);
                          setFlashKey((k) => k + 1);
                        }, 240);
                      }}
                      className="flex flex-col gap-0.5 w-full px-2 py-[7px] mb-1 border border-border-subtle hover:border-border-strong rounded-[4px] bg-surface-1 hover:bg-surface-2 text-text-primary text-left cursor-pointer text-[0.78rem]"
                    >
                      <span className="flex justify-between items-center font-mono text-[0.72rem]">
                        <MethodBadge method={item.method} />
                        <span className="text-ok">
                          {item.status} · {item.time}
                        </span>
                      </span>
                      <span className="text-text-muted font-mono text-[0.71rem] truncate">
                        {item.resolvedUrl}
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </aside>

          {/* Main editor */}
          <div className="flex flex-col min-w-0 px-4 py-3.5 bg-surface-1">
            <div className="flex flex-col sm:flex-row gap-2 items-stretch">
              <div className="flex-1 min-w-0 flex items-center border border-border-default focus-within:border-accent rounded-[6px] bg-canvas overflow-hidden transition-colors duration-150">
                <select
                  aria-label="HTTP method"
                  value={currentReq.method}
                  onChange={(e) => {
                    const matchIdx = REQUESTS.findIndex((r) => r.method === e.target.value);
                    if (matchIdx > -1) selectRequest(matchIdx);
                  }}
                  className={cn(
                    "h-[38px] px-2.5 border-0 border-r border-border-default bg-surface-2 font-mono text-[0.78rem] font-medium cursor-pointer",
                    HTTP_METHOD_TEXT[currentReq.method]
                  )}
                >
                  {METHODS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  aria-label="Request URL"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  onKeyDown={(e) => {
                    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                      executeRequest();
                    }
                  }}
                  className="flex-1 min-w-0 h-[38px] px-3 border-0 bg-transparent text-text-primary font-mono text-[0.82rem] focus:outline-none"
                />
              </div>

              <Button
                variant="accent"
                disabled={sendState === "sending"}
                onClick={executeRequest}
                className="h-[38px] sm:w-auto w-full"
              >
                {sendState === "sending" ? "Sending…" : "Send"}
              </Button>
            </div>

            {/* Resolved URL strip */}
            <div
              aria-label="Resolved target URL"
              className="flex items-center justify-between gap-3 mt-2 px-2.5 py-[5px] rounded-[4px] bg-subtle border border-border-subtle font-mono text-[0.74rem] text-text-muted overflow-x-auto"
            >
              <span className="whitespace-nowrap">
                Resolved: <span className="text-text-secondary">{resolvedUrl}</span>
              </span>
              <span className="text-accent-bright whitespace-nowrap">
                env: {activeEnv.label}
              </span>
            </div>

            {/* Send Progress */}
            <div
              aria-hidden="true"
              className="h-[2px] w-full bg-border-subtle mt-2.5 overflow-hidden rounded-[2px]"
            >
              <div
                className={cn(
                  "h-full transition-[width] ease-[cubic-bezier(0.16,1,0.3,1)]",
                  sendState === "idle" && "w-0 bg-accent duration-300",
                  sendState === "sending" && "w-[85%] bg-accent duration-350",
                  sendState === "done" && "w-full bg-ok duration-120"
                )}
              />
            </div>

            {/* Request Tabs */}
            <Tabs
              variant="underline"
              ariaLabel="Request configuration"
              items={requestTabs}
              value={reqTab}
              onChange={setReqTab}
              className="mt-2.5"
            />

            {/* Request Pane */}
            <div role="tabpanel" className="min-h-[92px] py-2.5 font-mono text-[0.78rem]">
              {reqTab === "params" && (
                <KeyValueTable
                  rows={currentReq.params}
                  resolveValue={resolveVars}
                  emptyMessage="No query parameters configured for this request."
                />
              )}
              {reqTab === "headers" && (
                <KeyValueTable
                  rows={currentReq.headers}
                  resolveValue={resolveVars}
                  emptyMessage="No custom headers configured."
                />
              )}
              {reqTab === "body" &&
                (currentReq.body ? (
                  <pre className="m-0 text-text-secondary leading-[1.6] overflow-x-auto">
                    <JsonHighlight data={currentReq.body} />
                  </pre>
                ) : (
                  <div className="text-text-muted py-2 px-1">
                    {currentReq.method} requests do not carry a payload body.
                  </div>
                ))}
              {reqTab === "auth" && (
                <KeyValueTable
                  rows={currentReq.auth}
                  resolveValue={resolveVars}
                  emptyMessage="No authentication configured."
                />
              )}
              {reqTab === "assertions" &&
                currentReq.assertions.map((a) => (
                  <div
                    key={a.rule}
                    className="flex justify-between px-2 py-1.5 border-b border-border-subtle"
                  >
                    <span>{a.rule}</span>
                    <span className="text-text-muted">assert</span>
                  </div>
                ))}
            </div>

            {/* Response Panel */}
            <div
              aria-live="polite"
              className="mt-1.5 border border-border-default rounded-[8px] bg-canvas overflow-hidden flex-1 flex flex-col"
            >
              <div className="flex items-center justify-between gap-3 px-3 py-2 bg-subtle border-b border-border-subtle flex-wrap">
                <Tabs
                  variant="subtab"
                  ariaLabel="Response views"
                  items={responseTabs}
                  value={resTab}
                  onChange={setResTab}
                />

                <div className="flex items-center gap-3 font-mono tabular-nums text-[0.76rem] text-text-muted">
                  <Badge
                    tone={
                      sendState === "sending"
                        ? "accent"
                        : !lastExecuted
                          ? "neutral"
                          : lastExecuted.status < 400
                            ? "ok"
                            : "err"
                    }
                  >
                    {sendState === "sending"
                      ? "Executing"
                      : lastExecuted
                        ? lastExecuted.statusText
                        : "Ready"}
                  </Badge>
                  {lastExecuted && sendState !== "sending" && (
                    <>
                      <span>{lastExecuted.time}</span>
                      <span>{bodySize} B</span>
                    </>
                  )}
                </div>
              </div>

              <pre
                key={flashKey}
                className={cn(
                  "m-0 p-3 font-mono text-[0.78rem] leading-[1.65] text-text-secondary overflow-x-auto min-h-[152px]",
                  flashKey > 0 && "animate-fade-soft"
                )}
              >
                {!lastExecuted ? (
                  "Press Send to simulate executing this request in the selected environment."
                ) : resTab === "body" ? (
                  lastExecuted.resBody ? (
                    <JsonHighlight data={lastExecuted.resBody} />
                  ) : (
                    <span className="text-text-muted">
                      (204 No Content — empty response body)
                    </span>
                  )
                ) : resTab === "headers" ? (
                  lastExecuted.resHeaders.map(([k, v], i) => (
                    <span key={k}>
                      <span className="text-accent-bright">{k}</span>: {v}
                      {i < lastExecuted.resHeaders.length - 1 ? "\n" : null}
                    </span>
                  ))
                ) : (
                  lastExecuted.assertions.map((a, i) => (
                    <span key={a.rule}>
                      <span className={a.pass ? "text-ok" : "text-err"}>
                        [{a.pass ? "PASS" : "FAIL"}]
                      </span>{" "}
                      {a.rule}{" "}
                      <span className="text-text-dim">— {a.msg}</span>
                      {i < lastExecuted.assertions.length - 1 ? "\n" : null}
                    </span>
                  ))
                )}
              </pre>
            </div>

            {/* Footnote */}
            <div className="flex justify-between items-center gap-3 mt-2.5 text-[0.76rem] text-text-muted flex-wrap">
              <span>
                Interactive simulation using sample payloads — no outbound network requests are sent from this page.
              </span>
              <span className="font-mono">Ctrl/Cmd + Enter to Send</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
