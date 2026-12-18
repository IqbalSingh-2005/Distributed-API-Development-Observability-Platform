"use client";

import type { EndpointItem, HistoryEntry, SidebarTabId } from "./types";

interface SidebarProps {
  activeTab: SidebarTabId;
  onTabChange: (tab: SidebarTabId) => void;
  endpoints: ReadonlyArray<EndpointItem>;
  selectedEndpointId: string;
  onSelectEndpoint: (endpointId: string) => void;
  history: ReadonlyArray<HistoryEntry>;
  onSelectHistory: (entry: HistoryEntry) => void;
  methodColor: Record<string, string>;
}

export function Sidebar({
  activeTab,
  onTabChange,
  endpoints,
  selectedEndpointId,
  onSelectEndpoint,
  history,
  onSelectHistory,
  methodColor,
}: SidebarProps) {
  const collections = Array.from(new Set(endpoints.map((ep) => ep.collection)));

  return (
    <aside
      aria-label="Collections and history"
      className="bg-[#0e1116] border-b min-[861px]:border-b-0 min-[861px]:border-r border-border-subtle flex flex-col min-w-0 min-h-0 max-h-[220px] min-[861px]:max-h-none"
    >
      <div
        role="tablist"
        aria-label="Sidebar view"
        className="grid grid-cols-2 border-b border-border-subtle shrink-0"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "collections"}
          onClick={() => onTabChange("collections")}
          className={`py-[9px] px-2 border-0 border-b-2 text-[0.78rem] font-medium cursor-pointer transition-colors duration-150 ${
            activeTab === "collections"
              ? "text-text-primary border-accent bg-surface-1"
              : "text-text-muted border-transparent bg-transparent hover:text-text-primary hover:bg-surface-1"
          }`}
        >
          Collections
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "history"}
          onClick={() => onTabChange("history")}
          className={`py-[9px] px-2 border-0 border-b-2 text-[0.78rem] font-medium cursor-pointer transition-colors duration-150 ${
            activeTab === "history"
              ? "text-text-primary border-accent bg-surface-1"
              : "text-text-muted border-transparent bg-transparent hover:text-text-primary hover:bg-surface-1"
          }`}
        >
          History ({history.length})
        </button>
      </div>

      {activeTab === "collections" ? (
        <div className="px-2 py-2.5 flex-1 overflow-y-auto">
          {collections.map((collectionName, idx) => {
            const items = endpoints.filter(
              (ep) => ep.collection === collectionName
            );
            return (
              <details
                key={collectionName}
                open
                className={idx > 0 ? "group mt-1" : "group"}
              >
                <summary className="flex items-center gap-1.5 px-2 py-1.5 rounded-[4px] text-[0.82rem] font-medium text-text-secondary cursor-pointer select-none list-none hover:bg-surface-2 hover:text-text-primary [&::-webkit-details-marker]:hidden">
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                    className="w-3 h-3 text-text-muted transition-transform duration-150 group-open:rotate-90"
                  >
                    <path
                      d="M4.5 2.5L8 6L4.5 9.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {collectionName}
                </summary>
                {items.map((endpoint) => {
                  const isActive = endpoint.id === selectedEndpointId;
                  return (
                    <button
                      key={endpoint.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => onSelectEndpoint(endpoint.id)}
                      className={`flex items-center gap-2 w-full pl-5 pr-2 py-1.5 mt-0.5 border-0 rounded-[4px] text-[0.81rem] text-left cursor-pointer transition-colors duration-150 ${
                        isActive
                          ? "bg-surface-3 text-text-primary"
                          : "bg-transparent text-text-muted hover:bg-surface-2 hover:text-text-primary"
                      }`}
                    >
                      <span
                        className={`font-mono text-[0.68rem] font-medium min-w-[42px] tracking-[0.02em] inline-block ${
                          methodColor[endpoint.method] ?? "text-text-secondary"
                        }`}
                      >
                        {endpoint.method}
                      </span>
                      <span className="truncate">{endpoint.name}</span>
                    </button>
                  );
                })}
              </details>
            );
          })}
        </div>
      ) : (
        <div className="px-2 py-2.5 flex-1 overflow-y-auto">
          {history.length === 0 ? (
            <div className="px-2.5 py-3.5 text-[0.8rem] text-text-muted leading-normal">
              Send a request to record method, resolved URL, status, and duration
              in session history.
            </div>
          ) : (
            history.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectHistory(item)}
                className="flex flex-col gap-0.5 w-full px-2 py-[7px] mb-1 border border-border-subtle hover:border-border-strong rounded-[4px] bg-surface-1 hover:bg-surface-2 text-text-primary text-left cursor-pointer text-[0.78rem]"
              >
                <span className="flex justify-between items-center font-mono text-[0.72rem]">
                  <span
                    className={`font-medium ${
                      methodColor[item.method] ?? "text-text-secondary"
                    }`}
                  >
                    {item.method}
                  </span>
                  <span className={item.status < 400 ? "text-ok" : "text-err"}>
                    {item.status} · {item.duration}
                  </span>
                </span>
                <span className="text-text-muted font-mono text-[0.71rem] truncate">
                  {item.resolvedUrl}
                </span>
              </button>
            ))
          )}
        </div>
      )}
    </aside>
  );
}
