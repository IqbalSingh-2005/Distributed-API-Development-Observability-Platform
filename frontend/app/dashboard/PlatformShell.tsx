import Link from "next/link";
import type { ReactNode } from "react";

const NAV_GROUPS = [
  {
    label: "WORKSPACE",
    items: [
      { label: "Home", href: "/dashboard/home", icon: "⌂" },
      { label: "Collections", href: "/dashboard/collections", icon: "▱" },
      { label: "Environments", href: "/dashboard/environments", icon: "⚙" },
      { label: "Request Builder", href: "/dashboard/request-builder", icon: "⌘" },
      { label: "Test Runner", href: "/dashboard/test-runner", icon: "▶" },
      { label: "OpenAPI Import", href: "/dashboard/openapi", icon: "↥" },
    ],
  },
  {
    label: "OPERATIONS",
    items: [
      { label: "Monitors", href: "/dashboard/monitors", icon: "◉" },
      { label: "Analytics", href: "/dashboard/analytics", icon: "▥" },
      { label: "Request History", href: "/dashboard/history", icon: "↺" },
    ],
  },
  {
    label: "COLLABORATION",
    items: [
      { label: "Team Members", href: "/dashboard/team", icon: "♙" },
      { label: "Settings", href: "/dashboard/settings", icon: "⚙" },
    ],
  },
] as const;

export function PlatformShell({
  active,
  title,
  eyebrow = "Core Platform API",
  children,
}: {
  active: string;
  title: string;
  eyebrow?: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-canvas text-text-primary">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[236px] border-r border-border-subtle bg-[#0d1015] md:flex md:flex-col">
        <div className="flex h-[72px] items-center border-b border-border-subtle px-5">
          <Link href="/dashboard/home" className="text-[17px] font-semibold tracking-tight">
            DADop
          </Link>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="mb-5">
              <div className="mb-2 px-3 text-[10px] font-semibold tracking-[0.16em] text-text-dim">
                {group.label}
              </div>
              {group.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`mb-0.5 flex h-9 items-center gap-3 rounded-md px-3 text-[13px] transition-colors ${
                    active === item.label
                      ? "bg-accent/10 text-accent-bright"
                      : "text-text-secondary hover:bg-surface-2 hover:text-text-primary"
                  }`}
                >
                  <span className="w-4 text-center text-[13px]">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="border-t border-border-subtle p-3">
          <div className="flex items-center gap-3 rounded-md px-2 py-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-ink">
              JD
            </div>
            <div>
              <div className="text-xs font-medium">Jordan Doe</div>
              <div className="text-[10px] text-text-muted">Developer</div>
            </div>
          </div>
        </div>
      </aside>

      <header className="fixed left-0 right-0 top-0 z-20 flex h-[72px] items-center justify-between border-b border-border-subtle bg-canvas/95 px-4 backdrop-blur md:left-[236px] md:px-7">
        <div className="flex items-center gap-2 text-xs">
          <span className="text-text-muted">{eyebrow}</span>
          <span className="text-border-strong">/</span>
          <span className="text-text-secondary">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="h-8 rounded-md border border-border-default bg-surface-1 px-3 text-xs text-text-secondary">
            Development
          </button>
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-border-default bg-surface-2 text-xs">
            JD
          </div>
        </div>
      </header>

      <div className="pt-[72px] md:pl-[236px]">
        {children}
      </div>
    </main>
  );
}
