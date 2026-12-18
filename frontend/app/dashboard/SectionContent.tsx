import { notFound } from "next/navigation";
import { PlatformShell } from "./PlatformShell";

type Section = {
  title: string;
  active: string;
  description: string;
  action: string;
};

const SECTIONS: Record<string, Section> = {
  home: {
    title: "Home",
    active: "Home",
    description: "Recent collections, workspaces, and quick actions.",
    action: "New Request",
  },
  collections: {
    title: "Collections",
    active: "Collections",
    description: "Organize endpoints and reusable request groups.",
    action: "New Collection",
  },
  environments: {
    title: "Environments",
    active: "Environments",
    description: "Manage variables and base URLs for each deployment stage.",
    action: "New Environment",
  },
  "test-runner": {
    title: "Test Runner",
    active: "Test Runner",
    description: "Run suites and inspect assertions across API workflows.",
    action: "Run Suite",
  },
  monitors: {
    title: "Monitors",
    active: "Monitors",
    description: "Schedule uptime and availability checks for endpoints.",
    action: "Create Monitor",
  },
  analytics: {
    title: "Analytics",
    active: "Analytics",
    description: "Latency percentiles, error rates, and endpoint throughput.",
    action: "Export Report",
  },
  history: {
    title: "Request History",
    active: "Request History",
    description: "Review and replay requests from the current workspace.",
    action: "Clear History",
  },
  team: {
    title: "Team Members",
    active: "Team Members",
    description: "Manage workspace access and collaborator roles.",
    action: "Invite Member",
  },
  openapi: {
    title: "API Import & OpenAPI",
    active: "OpenAPI Import",
    description: "Import specifications and generate collections automatically.",
    action: "Import API",
  },
  settings: {
    title: "Settings",
    active: "Settings",
    description: "Configure workspace identity, defaults, and integrations.",
    action: "Save Changes",
  },
};

function MetricCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-lg border border-border-subtle bg-surface-1 p-5">
      <div className="text-xs text-text-muted">{label}</div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
      <div className="mt-1 text-[11px] text-ok">{detail}</div>
    </div>
  );
}

function PageHeader({ section }: { section: Section }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-[28px] font-semibold tracking-tight">{section.title}</h1>
        <p className="mt-1 text-sm text-text-muted">{section.description}</p>
      </div>
      <button className="h-9 rounded-md bg-accent px-4 text-xs font-semibold text-accent-ink">
        {section.action}
      </button>
    </div>
  );
}

export function SectionContent({ sectionId }: { sectionId: string }) {
  const section = SECTIONS[sectionId];
  if (!section) notFound();

  return (
    <PlatformShell active={section.active} title={section.title}>
      <div className="mx-auto max-w-[1180px] px-4 py-6 md:px-7 md:py-8">
        <PageHeader section={section} />

        {sectionId === "home" && (
          <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Create New Request", icon: "+", href: "/dashboard/request-builder", tone: "bg-accent text-accent-ink" },
                { label: "New Collection", icon: "▱", href: "/dashboard/collections", tone: "bg-surface-2 text-text-primary" },
                { label: "Create Workspace", icon: "◇", href: "/dashboard/workspaces", tone: "bg-surface-2 text-text-primary" },
                { label: "Import Collection", icon: "↥", href: "/dashboard/openapi", tone: "bg-surface-2 text-text-primary" },
              ].map((action) => (
                <a key={action.label} href={action.href} className="flex min-h-24 items-center gap-3 rounded-lg border border-border-subtle bg-surface-1 p-4 transition-colors hover:border-border-strong">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-lg ${action.tone}`}>{action.icon}</span>
                  <span className="text-sm font-medium">{action.label}</span>
                </a>
              ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-lg border border-border-subtle bg-surface-1 p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-sm font-medium">Recent Collections</h2>
                  <a href="/dashboard/collections" className="text-xs text-accent-bright">View all</a>
                </div>
                {[
                  ["Core Platform API", "24 requests", "Updated 2 min ago"],
                  ["Payments", "18 requests", "Updated 1 hour ago"],
                  ["Identity", "12 requests", "Updated yesterday"],
                ].map((item) => (
                  <a key={item[0]} href="/dashboard/collections" className="flex items-center justify-between border-t border-border-subtle py-3 first:border-t-0">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-surface-3 text-xs">▱</span>
                      <div><div className="text-xs font-medium">{item[0]}</div><div className="mt-1 text-[10px] text-text-muted">{item[1]}</div></div>
                    </div>
                    <span className="text-[10px] text-text-muted">{item[2]}</span>
                  </a>
                ))}
              </div>

              <div className="rounded-lg border border-border-subtle bg-surface-1 p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-sm font-medium">Recent Workspaces</h2>
                  <a href="/dashboard/workspaces" className="text-xs text-accent-bright">View all</a>
                </div>
                {[
                  ["Core Platform", "Development", "12 members"],
                  ["Payment Services", "Production", "8 members"],
                  ["Identity Team", "Testing", "5 members"],
                ].map((item) => (
                  <a key={item[0]} href="/dashboard/workspaces" className="flex items-center justify-between border-t border-border-subtle py-3 first:border-t-0">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent/10 text-xs text-accent-bright">◇</span>
                      <div><div className="text-xs font-medium">{item[0]}</div><div className="mt-1 text-[10px] text-text-muted">{item[1]} · {item[2]}</div></div>
                    </div>
                    <span className="text-[10px] text-ok">Active</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {(sectionId === "collections" || sectionId === "history") && (
          <div className="overflow-hidden rounded-lg border border-border-subtle bg-surface-1">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border-subtle text-[10px] uppercase tracking-wider text-text-muted">
                <tr>{(sectionId === "collections" ? ["Name", "Requests", "Owner", "Updated"] : ["Method", "Endpoint", "Status", "Duration"]).map((h) => <th key={h} className="px-5 py-3 font-medium">{h}</th>)}</tr>
              </thead>
              <tbody>
                {(sectionId === "collections"
                  ? [["Core Platform API","24","Jordan Doe","2 min ago"],["Payments","18","Alex Smith","1 hour ago"],["Identity","12","Morgan Lee","Yesterday"]]
                  : [["GET","/v1/users","200","142 ms"],["POST","/v1/orders","201","186 ms"],["DELETE","/v1/sessions","204","98 ms"]]
                ).map((row, i) => (
                  <tr key={i} className="border-b border-border-subtle last:border-0">
                    {row.map((value, j) => <td key={j} className={`px-5 py-4 ${j === 0 ? "font-medium text-text-primary" : "text-text-muted"}`}>{value}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {sectionId === "environments" && (
          <div className="grid gap-4 md:grid-cols-3">
            {["Development","Testing","Production"].map((name, i) => (
              <div key={name} className="rounded-lg border border-border-subtle bg-surface-1 p-5">
                <div className="flex items-center justify-between"><h2 className="text-sm font-medium">{name}</h2><span className="text-xs text-ok">Active</span></div>
                <div className="mt-5 space-y-3 text-xs"><div className="flex justify-between"><span className="text-text-muted">Base URL</span><span>{i === 0 ? "localhost:3000" : i === 1 ? "staging.api.com" : "api.example.com"}</span></div><div className="flex justify-between"><span className="text-text-muted">Variables</span><span>{12 - i * 2}</span></div></div>
              </div>
            ))}
          </div>
        )}

        {sectionId === "test-runner" && (
          <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
            <div className="rounded-lg border border-border-subtle bg-surface-1 p-3">
              {["Core Platform Suite","Payments Suite","Identity Suite"].map((suite,i) => <button key={suite} className={`mb-1 w-full rounded-md px-3 py-3 text-left text-xs ${i === 0 ? "bg-surface-3" : "hover:bg-surface-2"}`}><span className="mr-2 text-ok">✓</span>{suite}<span className="float-right text-text-muted">{[12,8,6][i]} tests</span></button>)}
            </div>
            <div className="rounded-lg border border-border-subtle bg-surface-1 p-5">
              <div className="flex items-center justify-between border-b border-border-subtle pb-4"><div><h2 className="text-sm">Core Platform Suite</h2><p className="mt-1 text-xs text-text-muted">Last run 2 minutes ago</p></div><span className="rounded-full bg-ok/10 px-3 py-1 text-xs text-ok">Passed</span></div>
              {[["GET /v1/users","200 OK","142 ms"],["POST /v1/orders","201 Created","186 ms"],["GET /v1/health","200 OK","38 ms"]].map((r) => <div key={r[0]} className="flex items-center justify-between border-b border-border-subtle py-4 text-xs last:border-0"><span>{r[0]}</span><span className="text-ok">{r[1]}</span><span className="text-text-muted">{r[2]}</span></div>)}
            </div>
          </div>
        )}

        {sectionId === "monitors" && (
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {["Public API Health","Checkout Service","Identity Service","Status Page","Partner Gateway","Billing API"].map((name,i) => <div key={name} className="rounded-lg border border-border-subtle bg-surface-1 p-5"><div className="flex justify-between"><h2 className="text-sm">{name}</h2><span className="text-xs text-ok">● Operational</span></div><div className="mt-5 flex h-10 items-end gap-1">{[...Array(24)].map((_,j) => <span key={j} className="flex-1 rounded-sm bg-ok/60" style={{height:`${40+(j*7+i*3)%55}%`}} />)}</div><div className="mt-3 flex justify-between text-[10px] text-text-muted"><span>Every 1 min</span><span>{99.9-i*0.02}% uptime</span></div></div>)}
          </div>
        )}

        {sectionId === "analytics" && (
          <>
            <div className="mb-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"><MetricCard label="Total Requests" value="1.04M" detail="+12.4%" /><MetricCard label="Success Rate" value="99.82%" detail="+0.18%" /><MetricCard label="p95 Latency" value="286 ms" detail="-14 ms" /><MetricCard label="Error Rate" value="0.18%" detail="-0.04%" /></div>
            <div className="grid gap-4 lg:grid-cols-2"><div className="rounded-lg border border-border-subtle bg-surface-1 p-5"><h2 className="mb-5 text-sm">Latency percentiles</h2><div className="flex h-52 items-end gap-3">{[48,56,52,64,60,72,68,78,74,86,82,92].map((h,i)=><div key={i} className="flex-1 rounded-t-sm bg-info/70" style={{height:`${h}%`}} />)}</div></div><div className="rounded-lg border border-border-subtle bg-surface-1 p-5"><h2 className="mb-5 text-sm">Status distribution</h2>{[["2xx",99.82,"ok"],["4xx",0.14,"warn"],["5xx",0.04,"err"]].map(([label,pct,color])=><div key={String(label)} className="mb-5"><div className="mb-2 flex justify-between text-xs"><span>{label}</span><span>{pct}%</span></div><div className="h-2 rounded-full bg-surface-3"><div className={`h-2 rounded-full ${color==="ok"?"bg-ok":color==="warn"?"bg-warn":"bg-err"}`} style={{width:`${pct}%`}} /></div></div>)}</div></div>
          </>
        )}

        {sectionId === "team" && (
          <div className="overflow-hidden rounded-lg border border-border-subtle bg-surface-1">
            {[["Jordan Doe","jordan@dadop.dev","Owner","Active"],["Alex Smith","alex@dadop.dev","Admin","Active"],["Morgan Lee","morgan@dadop.dev","Developer","Invited"]].map((r,i)=><div key={r[0]} className="grid grid-cols-[1fr_1fr_120px_80px] items-center border-b border-border-subtle px-5 py-4 text-xs last:border-0"><div className="flex items-center gap-3"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-3">{String(r[0]).split(" ").map(n=>n[0]).join("")}</div><span>{r[0]}</span></div><span className="text-text-muted">{r[1]}</span><span>{r[2]}</span><span className={i===2?"text-warn":"text-ok"}>{r[3]}</span></div>)}
          </div>
        )}

        {sectionId === "openapi" && (
          <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
            <div className="flex min-h-72 flex-col items-center justify-center rounded-lg border border-dashed border-border-strong bg-surface-1 p-8 text-center"><div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-border-default bg-surface-2 text-xl">↥</div><h2 className="text-sm font-medium">Drop an OpenAPI specification</h2><p className="mt-2 max-w-sm text-xs text-text-muted">JSON or YAML up to 10 MB. We will validate the schema and preview generated endpoints.</p><button className="mt-5 h-9 rounded-md border border-border-default px-4 text-xs">Choose File</button></div>
            <div className="rounded-lg border border-border-subtle bg-surface-1 p-5"><h2 className="text-sm font-medium">Import options</h2>{["Generate collection","Include example responses","Resolve $ref schemas","Overwrite existing endpoints"].map((label,i)=><label key={label} className="mt-4 flex items-center gap-3 text-xs text-text-secondary"><input type="checkbox" defaultChecked={i<3} className="accent-accent" />{label}</label>)}</div>
          </div>
        )}

        {sectionId === "settings" && (
          <div className="grid max-w-3xl gap-4">
            {[["Workspace name","Core Platform API"],["Workspace slug","core-platform-api"],["Default environment","Development"],["Request timeout","30 seconds"]].map(([label,value])=><label key={label} className="rounded-lg border border-border-subtle bg-surface-1 p-4"><span className="mb-2 block text-xs text-text-muted">{label}</span><input defaultValue={value} className="h-9 w-full rounded-md border border-border-default bg-canvas px-3 text-xs outline-none" /></label>)}
          </div>
        )}
      </div>
    </PlatformShell>
  );
}
