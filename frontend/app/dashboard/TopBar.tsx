"use client";

import type { EnvOption, ProjectInfo } from "./types";

interface TopBarProps {
  project: ProjectInfo;
  environments: ReadonlyArray<EnvOption>;
  selectedEnv: string;
  onEnvChange: (nextEnv: string) => void;
}

export function TopBar({
  project,
  environments,
  selectedEnv,
  onEnvChange,
}: TopBarProps) {
  return (
    <header className="shrink-0 flex items-center justify-between gap-3 px-4 py-2.5 bg-subtle border-b border-border-subtle text-[0.8rem] flex-wrap">
      <div className="flex items-center gap-2 text-text-secondary min-w-0 flex-wrap">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[0.72rem] font-medium whitespace-nowrap font-mono tabular-nums border bg-surface-2 border-border-default text-text-muted">
          {project.name}
        </span>
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[0.72rem] font-medium whitespace-nowrap font-mono tabular-nums border bg-ok/6 border-ok/28 text-ok">
          {project.specStatus}
        </span>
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
            value={selectedEnv}
            onChange={(e) => onEnvChange(e.target.value)}
            className="bg-surface-2 text-text-primary border border-border-default hover:border-border-strong rounded-[4px] px-2 py-1 font-mono text-[0.76rem] cursor-pointer"
          >
            {environments.map((env) => (
              <option key={env.value} value={env.value}>
                {env.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </header>
  );
}
