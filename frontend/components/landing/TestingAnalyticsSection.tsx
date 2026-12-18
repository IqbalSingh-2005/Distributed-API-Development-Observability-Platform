"use client";

import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/components/ui/cn";
import { ANALYTICS, SUITE_ASSERTIONS, type AnalyticsEndpointKey } from "./data";

type SuiteRowState = "pass" | "fail" | "wait";

export function TestingAnalyticsSection() {
  const [suiteStates, setSuiteStates] = useState<SuiteRowState[]>(() =>
    SUITE_ASSERTIONS.map((a) => (a.pass ? "pass" : "fail"))
  );
  const [running, setRunning] = useState(false);
  const [endpoint, setEndpoint] = useState<AnalyticsEndpointKey>("orders");
  const [hoveredBar, setHoveredBar] = useState<{ index: number; value: number } | null>(null);
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const handleRerunSuite = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setRunning(true);
    setSuiteStates(SUITE_ASSERTIONS.map(() => "wait"));

    SUITE_ASSERTIONS.forEach((item, idx) => {
      const id = setTimeout(() => {
        setSuiteStates((prev) =>
          prev.map((st, i) => (i === idx ? (item.pass ? "pass" : "fail") : st))
        );
        if (idx === SUITE_ASSERTIONS.length - 1) {
          setRunning(false);
        }
      }, 140 * (idx + 1));
      timersRef.current.push(id);
    });
  };

  const data = ANALYTICS[endpoint];
  const maxVal = Math.max(...data.series, 200);
  const barW = 14;
  const gap = 6;

  return (
    <Section id="testing">
      <SectionHeader
        eyebrow="02 / Verification & Telemetry"
        title="Validate contracts automatically. Observe latency over time."
        description="Write deterministic assertions against status codes, JSON structure, and response-time budgets. Review historical execution metrics recorded from real runs."
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-6 items-stretch">
        {/* Automated Test Runner */}
        <Reveal>
          <div className="border border-border-default rounded-[12px] bg-surface-1 p-6 flex flex-col min-w-0 h-full">
            <div className="flex items-start justify-between gap-3 mb-[18px] flex-wrap">
              <div>
                <h3 className="m-0 font-medium text-[1.05rem] leading-[1.3] tracking-[-0.015em] text-text-primary">
                  Automated Test Runner
                </h3>
                <p className="m-0 mt-1.5 text-[0.88rem] text-text-secondary max-w-[44ch]">
                  Execute assertion suites against staging or production and surface exact failure diffs.
                </p>
              </div>
              <Button variant="default" size="xs" disabled={running} onClick={handleRerunSuite}>
                {running ? "Running…" : "Re-run suite"}
              </Button>
            </div>

            <div
              aria-live="polite"
              className="border border-border-subtle rounded-[8px] bg-canvas overflow-hidden mt-auto"
            >
              {SUITE_ASSERTIONS.map((item, idx) => {
                const state = suiteStates[idx];
                return (
                  <div
                    key={item.rule}
                    className="grid grid-cols-[1fr_auto] gap-2.5 items-center px-3.5 py-2.5 border-b last:border-b-0 border-border-subtle font-mono text-[0.78rem]"
                  >
                    <div>
                      <span className="text-text-primary">{item.rule}</span>
                      <span className="block text-[0.72rem] text-text-muted mt-0.5">
                        {item.detail}
                      </span>
                    </div>
                    {state === "wait" ? (
                      <Badge tone="neutral" bordered className="bg-surface-1">
                        WAIT
                      </Badge>
                    ) : state === "pass" ? (
                      <Badge tone="ok">PASS</Badge>
                    ) : (
                      <Badge tone="err">FAIL</Badge>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Performance Analytics & Scheduled Monitoring */}
        <Reveal>
          <div className="border border-border-default rounded-[12px] bg-surface-1 p-6 flex flex-col min-w-0 h-full">
            <div className="flex items-start justify-between gap-3 mb-[18px] flex-wrap">
              <div>
                <h3 className="m-0 font-medium text-[1.05rem] leading-[1.3] tracking-[-0.015em] text-text-primary">
                  Performance Analytics &amp; Scheduled Checks
                </h3>
                <p className="m-0 mt-1.5 text-[0.88rem] text-text-secondary max-w-[44ch]">
                  Inspect sample endpoint latency bands alongside background Celery Beat check outcomes.
                </p>
              </div>
              <select
                aria-label="Filter sample analytics by endpoint"
                value={endpoint}
                onChange={(e) => {
                  setEndpoint(e.target.value as AnalyticsEndpointKey);
                  setHoveredBar(null);
                }}
                className="bg-canvas text-text-primary border border-border-default rounded-[4px] px-2 py-[5px] font-mono text-[0.75rem] cursor-pointer"
              >
                <option value="orders">GET /v1/orders</option>
                <option value="create">POST /v1/orders</option>
                <option value="token">POST /v1/auth/token</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4">
              {[
                { label: "Min Latency", value: data.min },
                { label: "Avg Latency", value: data.avg },
                { label: "Max Latency", value: data.max },
              ].map((m) => (
                <div
                  key={m.label}
                  className="px-3 py-2.5 rounded-[6px] border border-border-subtle bg-canvas"
                >
                  <small className="block font-mono text-[0.7rem] text-text-muted uppercase">
                    {m.label}
                  </small>
                  <strong className="block font-mono tabular-nums text-[1.15rem] font-medium text-text-primary mt-[3px]">
                    {m.value}
                  </strong>
                </div>
              ))}
            </div>

            <div className="border border-border-subtle rounded-[8px] bg-canvas p-3.5">
              <div className="flex justify-between items-center font-mono text-[0.74rem] text-text-muted mb-2.5">
                <span>Sample Latency Trend (24 intervals)</span>
                <span className="text-accent-bright">
                  {hoveredBar
                    ? `Interval #${hoveredBar.index}: ${hoveredBar.value} ms`
                    : "Hover bars to inspect"}
                </span>
              </div>
              <svg
                className="w-full h-[112px] block"
                viewBox="0 0 480 112"
                role="img"
                aria-label="Sample endpoint latency bar chart"
              >
                {data.series.map((v, i) => {
                  const h = Math.max(10, Math.round((v / maxVal) * 92));
                  const x = i * (barW + gap);
                  const y = 104 - h;
                  const fill = v > 250 ? "#f59e0b" : "#3b82f6";
                  const isHovered = hoveredBar?.index === i + 1;
                  return (
                    <rect
                      key={i}
                      x={x}
                      y={y}
                      width={barW}
                      height={h}
                      rx={2}
                      fill={fill}
                      fillOpacity={isHovered ? 1 : 0.82}
                      className="cursor-pointer transition-opacity duration-100"
                      onMouseEnter={() => setHoveredBar({ index: i + 1, value: v })}
                      onMouseLeave={() => setHoveredBar(null)}
                    />
                  );
                })}
              </svg>
            </div>

            <div className="mt-3.5 pt-3.5 border-t border-border-subtle">
              <div className="flex justify-between font-mono text-[0.74rem] text-text-muted mb-2 gap-2 flex-wrap">
                <span>Scheduled Check History (5m interval)</span>
                <span className="text-text-secondary">{data.summary}</span>
              </div>
              <div
                aria-label="Sample 24-interval monitor timeline"
                className="grid grid-cols-12 sm:grid-cols-[repeat(24,minmax(0,1fr))] gap-[3px]"
              >
                {data.ticks.map((t, idx) => {
                  const title =
                    t === 0 ? "Timeout" : t === 2 ? "Latency > 300ms" : "200 OK";
                  return (
                    <span
                      key={idx}
                      title={`Check #${idx + 1}: ${title}`}
                      className={cn(
                        "h-[18px] rounded-[2px] transition-[opacity,transform] duration-120 hover:opacity-100 hover:scale-y-115",
                        t === 0 && "bg-err opacity-100",
                        t === 2 && "bg-warn opacity-95",
                        t === 1 && "bg-ok opacity-78"
                      )}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
