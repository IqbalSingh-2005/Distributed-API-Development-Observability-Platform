export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type SidebarTabId = "collections" | "history";
export type RequestTabId = "params" | "headers" | "body" | "auth" | "assertions";
export type ResponseTabId = "body" | "headers" | "tests";
export type SendState = "idle" | "sending" | "done";

export interface ProjectInfo {
  name: string;
  specStatus: string;
  defaultEnv: string;
  footnote: string;
  shortcut: string;
}

export interface EnvOption {
  value: string;
  label: string;
  shortLabel: string;
  baseUrl: string;
  token: string;
}

export interface KeyValueRow {
  key: string;
  value: string;
}

export interface AssertionItem {
  rule: string;
  pass: boolean;
  message: string;
}

export interface EndpointItem {
  id: string;
  collection: string;
  name: string;
  method: HttpMethod;
  url: string;
  params: KeyValueRow[];
  headers: KeyValueRow[];
  body: string;
  auth: KeyValueRow[];
  assertions: AssertionItem[];
  response: {
    status: number;
    statusText: string;
    duration: string;
    headers: KeyValueRow[];
    body: Record<string, unknown> | null;
  };
}

export interface HistoryEntry {
  id: string;
  endpointId: string;
  method: HttpMethod;
  resolvedUrl: string;
  status: number;
  statusText: string;
  duration: string;
}
