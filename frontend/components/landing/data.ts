import type { HttpMethod } from "@/components/ui/Badge";
import type { KeyValuePair } from "@/components/ui/KeyValueTable";

export type EnvKey = "dev" | "test" | "prod";

export interface EnvConfig {
  label: string;
  base: string;
  token: string;
}

export const ENVS: Record<EnvKey, EnvConfig> = {
  dev: {
    label: "development",
    base: "https://dev-api.acme.internal",
    token: "tok_dev_84c1a9f2",
  },
  test: {
    label: "testing",
    base: "https://staging-api.acme.dev",
    token: "tok_stg_39e0b71d",
  },
  prod: {
    label: "production",
    base: "https://api.acme.com",
    token: "tok_prd_9f4a21c8",
  },
};

export interface RequestAssertion {
  rule: string;
  pass: boolean;
  msg: string;
}

export interface SampleRequest {
  id: number;
  folder: "Orders" | "Customers" | "Auth";
  name: string;
  method: HttpMethod;
  url: string;
  params: ReadonlyArray<KeyValuePair>;
  headers: ReadonlyArray<KeyValuePair>;
  body: Record<string, unknown> | null;
  auth: ReadonlyArray<KeyValuePair>;
  assertions: ReadonlyArray<RequestAssertion>;
  status: number;
  statusText: string;
  time: string;
  resHeaders: ReadonlyArray<KeyValuePair>;
  resBody: Record<string, unknown> | null;
}

export const REQUESTS: ReadonlyArray<SampleRequest> = [
  {
    id: 0,
    folder: "Orders",
    name: "List orders",
    method: "GET",
    url: "{{base_url}}/v1/orders?status=paid",
    params: [
      ["status", "paid"],
      ["limit", "20"],
    ],
    headers: [
      ["Accept", "application/json"],
      ["X-Request-Id", "{{$uuid}}"],
    ],
    body: null,
    auth: [
      ["Scheme", "Bearer Token"],
      ["Token", "{{access_token}}"],
    ],
    assertions: [
      { rule: "status == 200", pass: true, msg: "200 OK matched" },
      { rule: "items.length > 0", pass: true, msg: "2 items returned" },
      { rule: "duration < 300 ms", pass: true, msg: "142 ms within budget" },
    ],
    status: 200,
    statusText: "200 OK",
    time: "142 ms",
    resHeaders: [
      ["content-type", "application/json; charset=utf-8"],
      ["x-ratelimit-remaining", "119"],
      ["cache-control", "no-store"],
    ],
    resBody: {
      items: [
        { id: "ord_1042", status: "paid", total: 48.5 },
        { id: "ord_1043", status: "paid", total: 112.0 },
      ],
      next_cursor: null,
    },
  },
  {
    id: 1,
    folder: "Orders",
    name: "Create order",
    method: "POST",
    url: "{{base_url}}/v1/orders",
    params: [],
    headers: [
      ["Content-Type", "application/json"],
      ["X-Idempotency-Key", "{{$uuid}}"],
    ],
    body: {
      customer_id: "cus_9821",
      currency: "USD",
      items: [{ sku: "api-pro-seat", qty: 2 }],
    },
    auth: [
      ["Scheme", "Bearer Token"],
      ["Token", "{{access_token}}"],
    ],
    assertions: [
      { rule: "status == 201", pass: true, msg: "201 Created matched" },
      { rule: 'body.id startsWith "ord_"', pass: true, msg: "ord_1044 verified" },
      { rule: "duration < 500 ms", pass: true, msg: "218 ms within budget" },
    ],
    status: 201,
    statusText: "201 Created",
    time: "218 ms",
    resHeaders: [
      ["content-type", "application/json"],
      ["location", "/v1/orders/ord_1044"],
    ],
    resBody: { id: "ord_1044", status: "pending", currency: "USD", total: 75.0 },
  },
  {
    id: 2,
    folder: "Orders",
    name: "Update status",
    method: "PATCH",
    url: "{{base_url}}/v1/orders/ord_1044",
    params: [],
    headers: [
      ["Content-Type", "application/json"],
      ["Accept", "application/json"],
    ],
    body: { status: "shipped", carrier: "dhl_express" },
    auth: [
      ["Scheme", "Bearer Token"],
      ["Token", "{{access_token}}"],
    ],
    assertions: [
      { rule: "status == 200", pass: true, msg: "200 OK matched" },
      { rule: 'body.status == "shipped"', pass: true, msg: "Updated state confirmed" },
    ],
    status: 200,
    statusText: "200 OK",
    time: "96 ms",
    resHeaders: [["content-type", "application/json"]],
    resBody: {
      id: "ord_1044",
      status: "shipped",
      updated_at: "2026-12-13T12:30:11Z",
    },
  },
  {
    id: 3,
    folder: "Orders",
    name: "Cancel order",
    method: "DELETE",
    url: "{{base_url}}/v1/orders/ord_1044",
    params: [["reason", "customer_request"]],
    headers: [["Accept", "application/json"]],
    body: null,
    auth: [
      ["Scheme", "Bearer Token"],
      ["Token", "{{access_token}}"],
    ],
    assertions: [
      { rule: "status == 204", pass: true, msg: "204 No Content matched" },
      { rule: "duration < 250 ms", pass: true, msg: "88 ms within budget" },
    ],
    status: 204,
    statusText: "204 No Content",
    time: "88 ms",
    resHeaders: [["x-request-id", "req_88b12c"]],
    resBody: null,
  },
  {
    id: 4,
    folder: "Customers",
    name: "Get customer",
    method: "GET",
    url: "{{base_url}}/v1/customers/cus_9821",
    params: [["include", "workspaces"]],
    headers: [["Accept", "application/json"]],
    body: null,
    auth: [
      ["Scheme", "Bearer Token"],
      ["Token", "{{access_token}}"],
    ],
    assertions: [
      { rule: "status == 200", pass: true, msg: "200 OK matched" },
      { rule: 'body.email contains "@"', pass: true, msg: "Valid email format" },
    ],
    status: 200,
    statusText: "200 OK",
    time: "114 ms",
    resHeaders: [["content-type", "application/json"]],
    resBody: {
      id: "cus_9821",
      name: "Northwind Logistics",
      tier: "team",
      active: true,
    },
  },
  {
    id: 5,
    folder: "Auth",
    name: "Issue token",
    method: "POST",
    url: "{{base_url}}/v1/auth/token",
    params: [],
    headers: [["Content-Type", "application/json"]],
    body: {
      grant_type: "client_credentials",
      scope: "orders:write monitors:read",
    },
    auth: [
      ["Scheme", "Basic Auth"],
      ["Client", "svc_orders_worker"],
    ],
    assertions: [
      { rule: "status == 200", pass: true, msg: "200 OK matched" },
      { rule: "body.expires_in == 3600", pass: true, msg: "TTL matches policy" },
    ],
    status: 200,
    statusText: "200 OK",
    time: "164 ms",
    resHeaders: [
      ["content-type", "application/json"],
      ["cache-control", "no-store"],
    ],
    resBody: {
      token_type: "Bearer",
      expires_in: 3600,
      scope: "orders:write monitors:read",
    },
  },
];

export type AnalyticsEndpointKey = "orders" | "create" | "token";

export interface AnalyticsDataset {
  label: string;
  min: string;
  avg: string;
  max: string;
  series: ReadonlyArray<number>;
  ticks: ReadonlyArray<0 | 1 | 2>;
  summary: string;
}

export const ANALYTICS: Record<AnalyticsEndpointKey, AnalyticsDataset> = {
  orders: {
    label: "GET /v1/orders",
    min: "84 ms",
    avg: "142 ms",
    max: "268 ms",
    series: [
      120, 138, 112, 155, 130, 118, 195, 144, 132, 126, 162, 140, 128, 136,
      268, 148, 134, 122, 119, 141, 135, 129, 146, 138,
    ],
    ticks: [
      1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1,
    ],
    summary: "Sample run: 23 pass · 1 timeout",
  },
  create: {
    label: "POST /v1/orders",
    min: "165 ms",
    avg: "218 ms",
    max: "340 ms",
    series: [
      198, 210, 204, 225, 248, 195, 212, 230, 218, 205, 280, 224, 215, 190,
      206, 232, 240, 211, 199, 220, 214, 340, 226, 212,
    ],
    ticks: [
      1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1,
    ],
    summary: "Sample run: 22 pass · 2 slow (>300 ms)",
  },
  token: {
    label: "POST /v1/auth/token",
    min: "62 ms",
    avg: "94 ms",
    max: "148 ms",
    series: [
      88, 92, 84, 96, 102, 91, 89, 110, 95, 86, 92, 98, 90, 85, 104, 93, 88,
      91, 97, 89, 94, 148, 92, 87,
    ],
    ticks: [
      1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
    ],
    summary: "Sample run: 24 pass · 0 failures",
  },
};

export interface SuiteAssertionItem {
  rule: string;
  detail: string;
  pass: boolean;
}

export const SUITE_ASSERTIONS: ReadonlyArray<SuiteAssertionItem> = [
  {
    rule: "status_code == 200",
    detail: "GET /v1/orders — expected 200, received 200",
    pass: true,
  },
  {
    rule: "json.items[0].id matches /^ord_/",
    detail: "Schema type string verified across 20 records",
    pass: true,
  },
  {
    rule: "response_time_ms < 300",
    detail: "Measured 142 ms against 300 ms threshold",
    pass: true,
  },
  {
    rule: "json.total == sum(line_items)",
    detail: "Expected 148.50, received 148.00 (currency rounding diff)",
    pass: false,
  },
];

export interface RbacRow {
  capability: string;
  owner: boolean;
  admin: boolean;
  editor: boolean;
  viewer: boolean;
}

export const RBAC_ROWS: ReadonlyArray<RbacRow> = [
  {
    capability: "Execute requests & inspect history",
    owner: true,
    admin: true,
    editor: true,
    viewer: true,
  },
  {
    capability: "Edit collections & test suites",
    owner: true,
    admin: true,
    editor: true,
    viewer: false,
  },
  {
    capability: "Schedule monitors & manage secrets",
    owner: true,
    admin: true,
    editor: false,
    viewer: false,
  },
  {
    capability: "Invite members & assign roles",
    owner: true,
    admin: true,
    editor: false,
    viewer: false,
  },
  {
    capability: "Delete workspace & transfer ownership",
    owner: true,
    admin: false,
    editor: false,
    viewer: false,
  },
];
