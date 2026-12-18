"use client";

import { useState, type ReactNode } from "react";
import { Section } from "@/components/ui/Container";
import { LockIcon, RetryIcon, ShieldIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { cn } from "@/components/ui/cn";

type RuntimePath = "all" | "sync" | "async";

const PATH_TABS: ReadonlyArray<TabItem<RuntimePath>> = [
  { id: "all", label: "All Runtime Paths" },
  { id: "sync", label: "Interactive Request Path" },
  { id: "async", label: "Scheduled Monitoring Path" },
];

const CAPTIONS: Record<RuntimePath, string> = {
  all: "Showing synchronous API proxy and asynchronous worker pipelines",
  sync: "Interactive path: Browser → FastAPI (auth + SSRF check) → Outbound HTTPX → PostgreSQL",
  async: "Scheduled path: Celery Scheduler → Redis Broker → Celery Workers → PostgreSQL",
};

function ArchNode({
  title,
  subtitle,
  core = false,
}: {
  title: string;
  subtitle: string;
  core?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex-1 min-w-[112px] px-3 py-2.5 rounded-[6px] border",
        core
          ? "border-accent/50 bg-accent/6"
          : "border-border-default bg-surface-1"
      )}
    >
      <strong className="block text-[0.86rem] font-medium text-text-primary">
        {title}
      </strong>
      <span className="block text-[0.75rem] text-text-muted mt-0.5">{subtitle}</span>
    </div>
  );
}

interface SecurityCard {
  title: string;
  description: string;
  icon: ReactNode;
}

const SECURITY_CARDS: ReadonlyArray<SecurityCard> = [
  {
    title: "SSRF Boundary Enforcement",
    description:
      "Outbound execution validates target hosts and blocks loopback, private, link-local, and cloud-metadata IP ranges.",
    icon: <ShieldIcon className="w-[15px] h-[15px] text-ok" />,
  },
  {
    title: "Bounded Retries & Timeouts",
    description:
      "Celery tasks apply strict timeouts, response-size caps, redirect validation, and bounded retry policies on transient failures.",
    icon: <RetryIcon className="w-[15px] h-[15px] text-ok" />,
  },
  {
    title: "Credential & Log Hygiene",
    description:
      "Sensitive environment secrets are encrypted at rest and never written raw to application logs or unrestricted response dumps.",
    icon: <LockIcon className="w-[15px] h-[15px] text-ok" />,
  },
];

export function ArchitectureSection() {
  const [pathMode, setPathMode] = useState<RuntimePath>("all");

  const syncDim = pathMode === "async";
  const asyncDim = pathMode === "sync";

  return (
    <Section id="architecture">
      <SectionHeader
        eyebrow="04 / Distributed Architecture"
        title="Built so work continues after you close the tab."
        description="Interactive requests execute synchronously through FastAPI, while scheduled monitoring and test suites dispatch to Redis and Celery workers for isolated, retry-bounded execution."
      />

      <Reveal>
        <div className="flex items-center justify-between gap-4 mb-5 flex-wrap">
          <Tabs
            variant="segmented"
            ariaLabel="Inspect execution path"
            items={PATH_TABS}
            value={pathMode}
            onChange={setPathMode}
          />
          <span className="font-mono text-[0.76rem] text-text-muted">
            {CAPTIONS[pathMode]}
          </span>
        </div>
      </Reveal>

      <Reveal>
        <div className="border border-border-default rounded-[12px] bg-surface-1 p-[26px] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Sync Lane */}
            <div
              className={cn(
                "border rounded-[8px] bg-canvas p-[18px] transition-[border-color,opacity] duration-220",
                syncDim ? "opacity-42 border-border-subtle" : "border-accent"
              )}
            >
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="font-mono text-[0.74rem] tracking-[0.05em] uppercase text-accent-bright">
                  Path A · Interactive Execution
                </span>
                <span className="font-mono text-[0.7rem] text-text-muted">
                  On-demand session
                </span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <ArchNode title="Browser" subtitle="React + TS UI" />
                <span className="text-accent-bright font-mono text-[0.85rem] shrink-0" aria-hidden="true">
                  →
                </span>
                <ArchNode title="FastAPI" subtitle="Auth, RBAC, SSRF guard" core />
                <span className="text-accent-bright font-mono text-[0.85rem] shrink-0" aria-hidden="true">
                  →
                </span>
                <ArchNode title="HTTPX Proxy" subtitle="Outbound target API" />
              </div>
            </div>

            {/* Async Lane */}
            <div
              className={cn(
                "border rounded-[8px] bg-canvas p-[18px] transition-[border-color,opacity] duration-220",
                asyncDim ? "opacity-42 border-border-subtle" : "border-accent"
              )}
            >
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="font-mono text-[0.74rem] tracking-[0.05em] uppercase text-accent-bright">
                  Path B · Scheduled &amp; Async Jobs
                </span>
                <span className="font-mono text-[0.7rem] text-text-muted">
                  Independent of browser
                </span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <ArchNode title="Scheduler" subtitle="Interval beat" />
                <span className="text-accent-bright font-mono text-[0.85rem] shrink-0" aria-hidden="true">
                  →
                </span>
                <ArchNode title="Redis" subtitle="Broker & rate cache" core />
                <span className="text-accent-bright font-mono text-[0.85rem] shrink-0" aria-hidden="true">
                  →
                </span>
                <ArchNode title="Celery Workers" subtitle="Checks & test suites" core />
              </div>
            </div>
          </div>

          {/* Animated Bridges */}
          <div aria-hidden="true" className="grid grid-cols-1 lg:grid-cols-2 gap-5 h-6 lg:h-9 items-center">
            <div
              className={cn(
                "bridge-line flex flex-col items-center justify-center h-full relative",
                syncDim && "bridge-line-dim"
              )}
            />
            <div
              className={cn(
                "bridge-line hidden lg:flex flex-col items-center justify-center h-full relative",
                asyncDim && "bridge-line-dim"
              )}
            />
          </div>

          {/* Shared Storage */}
          <div className="px-[18px] py-4 rounded-[8px] border border-border-default bg-subtle grid grid-cols-1 min-[861px]:grid-cols-[220px_1fr] gap-[18px] items-center">
            <ArchNode title="PostgreSQL" subtitle="SQLAlchemy 2.x + Alembic" core />
            <p className="m-0 text-[0.86rem] text-text-secondary">
              Durable persistence layer shared across both paths: stores users, workspaces, encrypted environment credentials, saved collections, execution history, assertion reports, and scheduled monitoring outcomes.
            </p>
          </div>

          {/* Security Row */}
          <div className="grid grid-cols-1 min-[861px]:grid-cols-3 gap-4 mt-5">
            {SECURITY_CARDS.map((card) => (
              <div
                key={card.title}
                className="px-[18px] py-4 rounded-[8px] border border-border-subtle bg-surface-1"
              >
                <h4 className="m-0 text-[0.9rem] font-medium tracking-[-0.015em] text-text-primary flex items-center gap-2 mb-1.5">
                  {card.icon}
                  {card.title}
                </h4>
                <p className="m-0 text-[0.83rem] text-text-muted leading-[1.5]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
