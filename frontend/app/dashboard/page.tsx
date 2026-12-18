import { DashboardWorkspace } from "./DashboardWorkspace";
import type { EndpointItem, EnvOption, HttpMethod, ProjectInfo } from "./types";
import { redirect } from "next/navigation";

const METHOD_COLOR: Record<string, string> = {
  GET: "text-ok",
  POST: "text-warn",
  PUT: "text-info",
  PATCH: "text-patch",
  DELETE: "text-err",
};

const PROJECT: ProjectInfo = {
  name: "org-name / sample-project",
  specStatus: "OpenAPI synced",
  defaultEnv: "dev",
  footnote: "Interactive placeholder preview — dummy request and response content.",
  shortcut: "Ctrl/Cmd + Enter to Send",
};

const ENVIRONMENTS: EnvOption[] = [
  {
    value: "dev",
    label: "Development",
    shortLabel: "development",
    baseUrl: "https://api.example.com",
    token: "tok_dev_sample_01",
  },
  {
    value: "test",
    label: "Testing",
    shortLabel: "testing",
    baseUrl: "https://staging-api.example.com",
    token: "tok_test_sample_02",
  },
  {
    value: "prod",
    label: "Production",
    shortLabel: "production",
    baseUrl: "https://prod-api.example.com",
    token: "tok_prod_sample_03",
  },
];

const METHODS: HttpMethod[] = ["GET", "POST", "PUT", "PATCH", "DELETE"];

const ENDPOINTS: EndpointItem[] = [
  {
    id: "get-items",
    collection: "Collection A",
    name: "Get items",
    method: "GET",
    url: "{{base_url}}/v1/resource?param=value",
    params: [
      { key: "param", value: "value" },
      { key: "limit", value: "10" },
    ],
    headers: [
      { key: "Accept", value: "application/json" },
      { key: "X-Request-Id", value: "req_sample_001" },
    ],
    body: "",
    auth: [
      { key: "Scheme", value: "Bearer Token" },
      { key: "Token", value: "{{access_token}}" },
    ],
    assertions: [
      { rule: "status == 200", pass: true, message: "200 OK matched" },
      { rule: "data.id exists", pass: true, message: "item_001 present" },
      { rule: "duration < 300 ms", pass: true, message: "42 ms within budget" },
    ],
    response: {
      status: 200,
      statusText: "200 OK",
      duration: "42 ms",
      headers: [
        { key: "content-type", value: "application/json; charset=utf-8" },
        { key: "cache-control", value: "no-store" },
      ],
      body: {
        status: "ok",
        message: "Dummy response payload",
        data: {
          id: "item_001",
          name: "Sample Resource",
        },
      },
    },
  },
  {
    id: "create-item",
    collection: "Collection A",
    name: "Create item",
    method: "POST",
    url: "{{base_url}}/v1/resource",
    params: [],
    headers: [
      { key: "Content-Type", value: "application/json" },
      { key: "X-Idempotency-Key", value: "idem_sample_002" },
    ],
    body: JSON.stringify(
      {
        name: "New Sample Resource",
        enabled: true,
      },
      null,
      2
    ),
    auth: [
      { key: "Scheme", value: "Bearer Token" },
      { key: "Token", value: "{{access_token}}" },
    ],
    assertions: [
      { rule: "status == 201", pass: true, message: "201 Created matched" },
      { rule: "data.created == true", pass: true, message: "created flag verified" },
    ],
    response: {
      status: 201,
      statusText: "201 Created",
      duration: "68 ms",
      headers: [
        { key: "content-type", value: "application/json; charset=utf-8" },
        { key: "location", value: "/v1/resource/item_002" },
      ],
      body: {
        status: "created",
        data: {
          id: "item_002",
          created: true,
        },
      },
    },
  },
  {
    id: "update-item",
    collection: "Collection A",
    name: "Update item",
    method: "PATCH",
    url: "{{base_url}}/v1/resource/item_001",
    params: [],
    headers: [{ key: "Content-Type", value: "application/json" }],
    body: JSON.stringify({ name: "Updated Resource" }, null, 2),
    auth: [
      { key: "Scheme", value: "Bearer Token" },
      { key: "Token", value: "{{access_token}}" },
    ],
    assertions: [
      { rule: "status == 200", pass: true, message: "200 OK matched" },
      { rule: "data.updated == true", pass: true, message: "updated flag verified" },
    ],
    response: {
      status: 200,
      statusText: "200 OK",
      duration: "54 ms",
      headers: [{ key: "content-type", value: "application/json; charset=utf-8" }],
      body: {
        status: "ok",
        data: {
          id: "item_001",
          name: "Updated Resource",
          updated: true,
        },
      },
    },
  },
  {
    id: "delete-item",
    collection: "Collection A",
    name: "Delete item",
    method: "DELETE",
    url: "{{base_url}}/v1/resource/item_001",
    params: [],
    headers: [{ key: "Accept", value: "application/json" }],
    body: "",
    auth: [
      { key: "Scheme", value: "Bearer Token" },
      { key: "Token", value: "{{access_token}}" },
    ],
    assertions: [
      { rule: "status == 204", pass: true, message: "204 No Content matched" },
    ],
    response: {
      status: 204,
      statusText: "204 No Content",
      duration: "31 ms",
      headers: [{ key: "x-request-id", value: "req_del_004" }],
      body: null,
    },
  },
  {
    id: "fetch-resource",
    collection: "Collection B",
    name: "Fetch resource",
    method: "GET",
    url: "{{base_url}}/v1/health",
    params: [{ key: "verbose", value: "true" }],
    headers: [{ key: "Accept", value: "application/json" }],
    body: "",
    auth: [],
    assertions: [
      { rule: "status == 200", pass: true, message: "Service healthy" },
    ],
    response: {
      status: 200,
      statusText: "200 OK",
      duration: "19 ms",
      headers: [{ key: "content-type", value: "application/json; charset=utf-8" }],
      body: {
        healthy: true,
        region: "sample-region",
      },
    },
  },
  {
    id: "sample-action",
    collection: "Collection C",
    name: "Sample action",
    method: "POST",
    url: "{{base_url}}/v1/auth/token",
    params: [],
    headers: [{ key: "Content-Type", value: "application/json" }],
    body: JSON.stringify({ grant_type: "client_credentials" }, null, 2),
    auth: [],
    assertions: [
      { rule: "status == 200", pass: true, message: "Token issued" },
      { rule: "access_token exists", pass: true, message: "Bearer token returned" },
    ],
    response: {
      status: 200,
      statusText: "200 OK",
      duration: "76 ms",
      headers: [{ key: "content-type", value: "application/json; charset=utf-8" }],
      body: {
        token_type: "Bearer",
        access_token: "tok_sample_issued",
        expires_in: 3600,
      },
    },
  },
];

export function DashboardRequestBuilderPage() {
  return (
    <DashboardWorkspace
      project={PROJECT}
      environments={ENVIRONMENTS}
      endpoints={ENDPOINTS}
      methods={METHODS}
      methodColor={METHOD_COLOR}
    />
  );
}

export default function DashboardPage() {
  redirect("/dashboard/home");
}
