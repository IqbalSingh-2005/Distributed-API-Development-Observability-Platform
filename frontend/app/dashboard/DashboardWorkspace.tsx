"use client";

import { useEffect, useRef, useState } from "react";
import { RequestPanel } from "./RequestPanel";
import { ResponsePanel } from "./ResponsePanel";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import type {
  AssertionItem,
  EndpointItem,
  EnvOption,
  HistoryEntry,
  HttpMethod,
  KeyValueRow,
  ProjectInfo,
  RequestTabId,
  ResponseTabId,
  SendState,
  SidebarTabId,
} from "./types";

interface DashboardWorkspaceProps {
  project: ProjectInfo;
  environments: ReadonlyArray<EnvOption>;
  endpoints: ReadonlyArray<EndpointItem>;
  methods: ReadonlyArray<HttpMethod>;
  methodColor: Record<string, string>;
}

export function DashboardWorkspace({
  project,
  environments,
  endpoints,
  methods,
  methodColor,
}: DashboardWorkspaceProps) {
  const firstEndpoint = endpoints[0];

  const [selectedEnv, setSelectedEnv] = useState<string>(project.defaultEnv);
  const [sidebarTab, setSidebarTab] = useState<SidebarTabId>("collections");
  const [selectedEndpointId, setSelectedEndpointId] = useState<string>(
    firstEndpoint.id
  );

  const [method, setMethod] = useState<HttpMethod>(firstEndpoint.method);
  const [url, setUrl] = useState<string>(firstEndpoint.url);
  const [params, setParams] = useState<KeyValueRow[]>(firstEndpoint.params);
  const [headers, setHeaders] = useState<KeyValueRow[]>(firstEndpoint.headers);
  const [body, setBody] = useState<string>(firstEndpoint.body);
  const [auth, setAuth] = useState<KeyValueRow[]>(firstEndpoint.auth);
  const [assertions, setAssertions] = useState<AssertionItem[]>(
    firstEndpoint.assertions
  );

  const [requestTab, setRequestTab] = useState<RequestTabId>("params");
  const [responseTab, setResponseTab] = useState<ResponseTabId>("body");
  const [sendState, setSendState] = useState<SendState>("done");
  const [executedResponse, setExecutedResponse] = useState<{
    status: number;
    statusText: string;
    duration: string;
    headers: KeyValueRow[];
    body: Record<string, unknown> | null;
    assertions: AssertionItem[];
  } | null>({
    ...firstEndpoint.response,
    assertions: firstEndpoint.assertions,
  });

  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const activeEnv =
    environments.find((env) => env.value === selectedEnv) ?? environments[0];

  const resolveVars = (input: string) =>
    input
      .replace(/\{\{base_url\}\}/g, activeEnv.baseUrl)
      .replace(/\{\{access_token\}\}/g, activeEnv.token);

  const resolvedUrl = resolveVars(url);

  const loadEndpoint = (endpoint: EndpointItem, preserveIdle = true) => {
    setSelectedEndpointId(endpoint.id);
    setMethod(endpoint.method);
    setUrl(endpoint.url);
    setParams(endpoint.params);
    setHeaders(endpoint.headers);
    setBody(endpoint.body);
    setAuth(endpoint.auth);
    setAssertions(endpoint.assertions);
    if (preserveIdle) {
      setSendState("idle");
      setExecutedResponse(null);
    }
  };

  const handleSelectEndpoint = (endpointId: string) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    const target = endpoints.find((ep) => ep.id === endpointId);
    if (!target) return;
    loadEndpoint(target, true);
  };

  const handleMethodChange = (nextMethod: HttpMethod) => {
    setMethod(nextMethod);
    const matched = endpoints.find((ep) => ep.method === nextMethod);
    if (matched) {
      loadEndpoint(matched, true);
    }
  };

  const executeRequest = (targetEndpointId: string, customUrl?: string) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    const target =
      endpoints.find((ep) => ep.id === targetEndpointId) ?? firstEndpoint;

    setSendState("sending");
    const urlToResolve = customUrl ?? url;

    timerRef.current = setTimeout(() => {
      const nextResolved = resolveVars(urlToResolve);
      setSendState("done");
      setExecutedResponse({
        ...target.response,
        assertions: target.assertions,
      });
      setHistory((prev) =>
        [
          {
            id: `${target.id}-${Date.now()}`,
            endpointId: target.id,
            method: target.method,
            resolvedUrl: nextResolved,
            status: target.response.status,
            statusText: target.response.statusText,
            duration: target.response.duration,
          },
          ...prev,
        ].slice(0, 10)
      );
    }, 280);
  };

  const handleSelectHistory = (entry: HistoryEntry) => {
    const target = endpoints.find((ep) => ep.id === entry.endpointId);
    if (!target) return;
    loadEndpoint(target, false);
    executeRequest(target.id, target.url);
  };

  return (
    <main className="min-h-screen min-[861px]:h-screen w-full bg-surface-1 flex flex-col overflow-x-hidden min-[861px]:overflow-hidden">
      <div
        role="region"
        aria-label="API workspace"
        className="w-full flex-1 flex flex-col min-h-0 bg-surface-1"
      >
        <TopBar
          project={project}
          environments={environments}
          selectedEnv={selectedEnv}
          onEnvChange={setSelectedEnv}
        />

        <div className="flex-1 min-h-0 grid grid-cols-1 min-[861px]:grid-cols-[260px_1fr]">
          <Sidebar
            activeTab={sidebarTab}
            onTabChange={setSidebarTab}
            endpoints={endpoints}
            selectedEndpointId={selectedEndpointId}
            onSelectEndpoint={handleSelectEndpoint}
            history={history}
            onSelectHistory={handleSelectHistory}
            methodColor={methodColor}
          />

          <div className="flex flex-col min-w-0 min-h-0 px-4 py-3.5 bg-surface-1">
            <RequestPanel
              methods={methods}
              methodColor={methodColor}
              method={method}
              onMethodChange={handleMethodChange}
              url={url}
              onUrlChange={setUrl}
              resolvedUrl={resolvedUrl}
              activeEnvLabel={activeEnv.shortLabel}
              sendState={sendState}
              onSend={() => executeRequest(selectedEndpointId)}
              activeTab={requestTab}
              onTabChange={setRequestTab}
              params={params}
              onParamsChange={setParams}
              headers={headers}
              onHeadersChange={setHeaders}
              body={body}
              onBodyChange={setBody}
              auth={auth}
              onAuthChange={setAuth}
              assertions={assertions}
              resolveVars={resolveVars}
            />

            <ResponsePanel
              activeTab={responseTab}
              onTabChange={setResponseTab}
              sendState={sendState}
              response={executedResponse}
              footnote={project.footnote}
              shortcut={project.shortcut}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
