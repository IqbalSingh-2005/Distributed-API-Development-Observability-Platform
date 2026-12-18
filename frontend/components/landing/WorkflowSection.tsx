import type { ReactNode } from "react";
import { Section } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface WorkflowStep {
  index: string;
  title: string;
  description: string;
  icon: ReactNode;
}

const WORKFLOW_STEPS: ReadonlyArray<WorkflowStep> = [
  {
    index: "STEP 01",
    title: "Create or import request",
    description:
      "Select an HTTP method, enter a target URL, or import an existing OpenAPI 3.1 specification.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="14" height="12" rx="2" />
        <path d="M6 8h8M6 12h5" />
      </svg>
    ),
  },
  {
    index: "STEP 02",
    title: "Bind auth & environment",
    description:
      "Attach Bearer tokens, API keys, or Basic credentials scoped cleanly per deployment stage.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="7" cy="10" r="3" />
        <path d="M10 10h7M14 10v3" />
      </svg>
    ),
  },
  {
    index: "STEP 03",
    title: "Execute via FastAPI",
    description:
      "Dispatch the request through the SSRF-validated backend proxy and inspect headers, body, and duration.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 10h12M12 6l4 4-4 4" />
      </svg>
    ),
  },
  {
    index: "STEP 04",
    title: "Validate with assertions",
    description:
      "Assert status codes, JSON payload keys, and latency limits to catch contract regressions early.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 10.5l4 4 8-8" />
      </svg>
    ),
  },
  {
    index: "STEP 05",
    title: "Save to team collection",
    description:
      "Organize requests into folders inside shared workspaces governed by Owner, Admin, Editor, and Viewer roles.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 5h5l2 2h7v8H3V5z" />
      </svg>
    ),
  },
  {
    index: "STEP 06",
    title: "Schedule & analyze",
    description:
      "Hand off checks to Celery workers on a schedule and track pass rates and latency in PostgreSQL.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 14l4-4 3 3 7-7" />
        <path d="M13 6h4v4" />
      </svg>
    ),
  },
];

export function WorkflowSection() {
  return (
    <Section id="workflow" alt>
      <SectionHeader
        eyebrow="03 / Engineering Workflow"
        title="From an ad-hoc request to continuous monitoring."
        description="A consistent workflow that turns manual endpoint debugging into durable team test suites and scheduled background checks."
      />

      <Reveal>
        <ol className="grid grid-cols-1 sm:grid-cols-2 min-[861px]:grid-cols-3 border-t border-l border-border-default rounded-[12px] overflow-hidden list-none m-0 p-0">
          {WORKFLOW_STEPS.map((step) => (
            <li
              key={step.index}
              className="px-6 py-[26px] border-r border-b border-border-default bg-surface-1 hover:bg-surface-2 transition-colors duration-180"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[0.74rem] text-accent-bright tracking-[0.06em]">
                  {step.index}
                </span>
                <span
                  className="w-7 h-7 grid place-items-center text-text-secondary"
                  aria-hidden="true"
                >
                  {step.icon}
                </span>
              </div>
              <h3 className="m-0 mb-2 font-medium text-[1.05rem] leading-[1.3] tracking-[-0.015em] text-text-primary">
                {step.title}
              </h3>
              <p className="m-0 text-[0.88rem] text-text-muted leading-[1.55]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
