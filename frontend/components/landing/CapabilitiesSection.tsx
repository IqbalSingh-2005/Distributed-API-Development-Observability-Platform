"use client";

import { useState, type ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { Section } from "@/components/ui/Container";
import { CheckIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/components/ui/cn";
import { RBAC_ROWS } from "./data";

type CapabilityId = "builder" | "envs" | "openapi" | "rbac";

interface CapabilityTab {
  id: CapabilityId;
  num: string;
  title: string;
  description: string;
}

const CAPABILITY_TABS: ReadonlyArray<CapabilityTab> = [
  {
    id: "builder",
    num: "01",
    title: "HTTP Request Builder & Auth",
    description:
      "Full control over GET, POST, PUT, PATCH, DELETE, headers, JSON payloads, and credentials.",
  },
  {
    id: "envs",
    num: "02",
    title: "Environments & Variable Resolution",
    description:
      "Isolate development, testing, and production variables without leaking encrypted secrets.",
  },
  {
    id: "openapi",
    num: "03",
    title: "OpenAPI 3.1 JSON / YAML Import",
    description:
      "Parse paths, methods, parameters, and schemas directly into editable team collections.",
  },
  {
    id: "rbac",
    num: "04",
    title: "Workspaces & Role-Based Access",
    description:
      "Enforce Owner, Admin, Editor, and Viewer permissions server-side on every endpoint.",
  },
];

function PanelHeader({ title, tag }: { title: string; tag: string }) {
  return (
    <div className="flex items-center justify-between gap-3 pb-3.5 mb-[18px] border-b border-border-subtle flex-wrap">
      <h4 className="m-0 text-[0.96rem] font-medium tracking-[-0.015em] text-text-primary">
        {title}
      </h4>
      <Badge tone="neutral" bordered className="bg-surface-1 text-text-secondary">
        {tag}
      </Badge>
    </div>
  );
}

function BulletList({ items }: { items: ReadonlyArray<string> }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3 mt-5 pt-[18px] border-t border-border-subtle text-[0.84rem] text-text-secondary">
      {items.map((item) => (
        <div key={item} className="flex items-start gap-2">
          <CheckIcon className="w-[15px] h-[15px] text-ok shrink-0 mt-0.5" />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

const PANELS: Record<CapabilityId, ReactNode> = {
  builder: (
    <>
      <div>
        <PanelHeader title="Typed Request & Credential Configuration" tag="HTTPX Outbound Client" />
        <CodeBlock>
          <span className="text-info">POST</span> {"{{base_url}}/v1/orders\n"}
          <span className="text-accent-bright">Authorization</span>: Bearer {"{{access_token}}   "}
          <span className="text-text-dim"># Encrypted at rest</span>
          {"\n"}
          <span className="text-accent-bright">Content-Type</span>: application/json{"\n"}
          <span className="text-accent-bright">X-Idempotency-Key</span>: {"{{$uuid}}\n\n"}
          {"{\n  "}
          <span className="text-accent-bright">&quot;customer_id&quot;</span>:{" "}
          <span className="text-ok">&quot;cus_9821&quot;</span>,{"\n  "}
          <span className="text-accent-bright">&quot;currency&quot;</span>:{" "}
          <span className="text-ok">&quot;USD&quot;</span>,{"\n  "}
          <span className="text-accent-bright">&quot;items&quot;</span>: [{"{ "}
          <span className="text-accent-bright">&quot;sku&quot;</span>:{" "}
          <span className="text-ok">&quot;api-pro-seat&quot;</span>,{" "}
          <span className="text-accent-bright">&quot;qty&quot;</span>:{" "}
          <span className="text-warn">3</span> {"}]"}
          {"\n}"}
        </CodeBlock>
      </div>
      <BulletList
        items={[
          "API Key, Bearer Token & Basic Auth support",
          "Persisted collections, folders & request history",
          "Server-side execution with response size limits",
          "Raw secrets masked in logs and history",
        ]}
      />
    </>
  ),
  envs: (
    <>
      <div>
        <PanelHeader title="Environment Variable Resolution" tag="3 Active Scopes" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4">
          <div className="p-3 rounded-[6px] border border-border-subtle bg-surface-1">
            <div className="text-[0.82rem] font-medium text-text-primary flex justify-between">
              Development <span className="font-mono text-ok">active</span>
            </div>
            <div className="font-mono text-[0.74rem] text-text-muted mt-1.5 break-all">
              base_url = https://dev-api.acme.internal
            </div>
          </div>
          <div className="p-3 rounded-[6px] border border-border-subtle bg-surface-1">
            <div className="text-[0.82rem] font-medium text-text-primary flex justify-between">
              Testing
            </div>
            <div className="font-mono text-[0.74rem] text-text-muted mt-1.5 break-all">
              base_url = https://staging-api.acme.dev
            </div>
          </div>
          <div className="p-3 rounded-[6px] border border-accent bg-surface-1">
            <div className="text-[0.82rem] font-medium text-text-primary flex justify-between">
              Production <span className="font-mono text-warn">protected</span>
            </div>
            <div className="font-mono text-[0.74rem] text-text-muted mt-1.5 break-all">
              base_url = https://api.acme.com
            </div>
          </div>
        </div>
        <CodeBlock>
          <span className="text-text-dim">
            # Template resolved at execution time without mutating saved request
          </span>
          {"\n"}
          <span className="text-accent-bright">template</span>: &quot;{"{{base_url}}/v1/orders?env={{env_name}}"}&quot;{"\n"}
          <span className="text-accent-bright">resolved</span>:{" "}
          <span className="text-ok">&quot;https://api.acme.com/v1/orders?env=production&quot;</span>
          {"\n"}
          <span className="text-accent-bright">secret  </span>: &quot;Bearer ••••••••••••9f4a&quot;{"  "}
          <span className="text-text-dim"># Decrypted in worker memory only</span>
        </CodeBlock>
      </div>
      <BulletList
        items={[
          "Resolves variables in URLs, headers, and JSON bodies",
          "One-click context switching across stages",
        ]}
      />
    </>
  ),
  openapi: (
    <>
      <div>
        <PanelHeader title="OpenAPI Specification Parser" tag="JSON & YAML" />
        <CodeBlock>
          <span className="text-accent-bright">openapi</span>:{" "}
          <span className="text-ok">&quot;3.1.0&quot;</span>
          {"\n"}
          <span className="text-accent-bright">paths</span>:{"\n  "}
          <span className="text-accent-bright">/v1/orders</span>:{"\n    "}
          <span className="text-info">get</span>: {" { summary: "}
          <span className="text-ok">&quot;List orders&quot;</span>, parameters: [status, limit] {" }\n    "}
          <span className="text-warn">post</span>: {"{ summary: "}
          <span className="text-ok">&quot;Create order&quot;</span>, requestBody: OrderCreateSchema {" }\n\n"}
          <span className="text-ok">
            → Parsed 2 folders, 6 endpoints, 4 request schemas into Collection &quot;Orders API&quot;
          </span>
        </CodeBlock>
      </div>
      <BulletList
        items={[
          "Generates editable collection folders automatically",
          "Extracts query parameters, headers, and sample bodies",
        ]}
      />
    </>
  ),
  rbac: (
    <>
      <div>
        <PanelHeader title="Backend-Enforced Workspace Permissions" tag="FastAPI Dependency Guards" />
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[0.82rem]">
            <thead>
              <tr>
                {["Capability", "Owner", "Admin", "Editor", "Viewer"].map((h) => (
                  <th
                    key={h}
                    className="text-left px-2.5 py-2 font-mono text-[0.72rem] text-text-muted border-b border-border-default"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RBAC_ROWS.map((row) => (
                <tr key={row.capability}>
                  <td className="px-2.5 py-[9px] border-b border-border-subtle text-text-primary font-medium">
                    {row.capability}
                  </td>
                  {[row.owner, row.admin, row.editor, row.viewer].map((allowed, idx) => (
                    <td
                      key={idx}
                      className={cn(
                        "px-2.5 py-[9px] border-b border-border-subtle font-mono text-[0.78rem]",
                        allowed ? "text-ok" : "text-text-dim"
                      )}
                    >
                      {allowed ? "ALLOW" : "DENY"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <BulletList
        items={[
          "Enforced at API route boundaries, not just UI state",
          "Workspace activity audit records retained in PostgreSQL",
        ]}
      />
    </>
  ),
};

export function CapabilitiesSection() {
  const [activeTab, setActiveTab] = useState<CapabilityId>("builder");

  return (
    <Section id="capabilities" alt>
      <SectionHeader
        eyebrow="01 / Core Workspace"
        title="Structured from the first request to team governance."
        description="Every artifact—request definitions, environment secrets, OpenAPI schemas, and role policies—lives inside one typed workspace backed by FastAPI and PostgreSQL."
      />

      <Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] border border-border-default rounded-[12px] bg-surface-1 overflow-hidden">
          <div
            role="tablist"
            aria-label="Platform capabilities"
            className="border-b lg:border-b-0 lg:border-r border-border-subtle grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-col"
          >
            {CAPABILITY_TABS.map((tab, idx) => {
              const selected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex flex-col gap-1.5 px-[22px] py-5 border-0 border-b border-border-subtle lg:border-l-2 text-left cursor-pointer transition-colors duration-150",
                    idx % 2 === 0 && "sm:border-r lg:border-r-0",
                    idx >= 2 && "sm:border-b-0 lg:border-b",
                    idx === CAPABILITY_TABS.length - 1 && "lg:border-b-0",
                    selected
                      ? "bg-surface-2 border-b-2 border-b-accent lg:border-b lg:border-b-border-subtle lg:border-l-accent"
                      : "bg-transparent lg:border-l-transparent hover:bg-surface-2"
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[0.72rem]",
                      selected ? "text-accent-bright" : "text-text-muted"
                    )}
                  >
                    {tab.num}
                  </span>
                  <h3 className="m-0 font-medium text-[0.98rem] leading-[1.3] tracking-[-0.015em] text-text-primary">
                    {tab.title}
                  </h3>
                  <p className="m-0 text-[0.84rem] text-text-muted leading-[1.45]">
                    {tab.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="p-7 bg-canvas flex flex-col justify-between min-w-0">
            <div key={activeTab} role="tabpanel" className="animate-fade-soft">
              {PANELS[activeTab]}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
