"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cn } from "@/components/ui/cn";
import {
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  CloseIcon,
  DocIcon,
  ListLinesIcon,
  MenuIcon,
  NodesIcon,
  ShieldIcon,
} from "@/components/ui/Icons";

interface DropdownItem {
  href: string;
  title: string;
  description: string;
  icon: ReactNode;
}

const PRODUCT_ITEMS: ReadonlyArray<DropdownItem> = [
  {
    href: "#capabilities",
    title: "Request Builder & Environments",
    description: "Compose HTTP requests with resolved variables and credentials.",
    icon: <ListLinesIcon />,
  },
  {
    href: "#testing",
    title: "Automated Testing & Analytics",
    description: "Run assertions and inspect latency, volume, and failure trends.",
    icon: <CheckIcon />,
  },
  {
    href: "#architecture",
    title: "Scheduled Background Workers",
    description: "Redis and Celery checks execute independently of your browser.",
    icon: <NodesIcon />,
  },
];

const RESOURCE_ITEMS: ReadonlyArray<DropdownItem> = [
  {
    href: "/docs",
    title: "Documentation",
    description: "API references, OpenAPI import schema, and deployment guide.",
    icon: <DocIcon />,
  },
  {
    href: "#architecture",
    title: "Security & SSRF Model",
    description: "Outbound address validation, timeouts, and encrypted secrets.",
    icon: <ShieldIcon />,
  },
];

type DropdownKey = "product" | "resources" | null;

function NavDropdown({
  id,
  label,
  items,
  isOpen,
  onOpen,
  onClose,
  onToggle,
  onSelect,
}: {
  id: string;
  label: string;
  items: ReadonlyArray<DropdownItem>;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
  onSelect: () => void;
}) {
  return (
    <li
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        className={cn(
          "inline-flex items-center gap-1.5 h-9 px-4 rounded-full border-0 text-[0.92rem] font-medium cursor-pointer transition-colors duration-150",
          isOpen
            ? "text-text-primary bg-surface-3"
            : "text-text-secondary bg-transparent hover:text-text-primary hover:bg-surface-2"
        )}
      >
        {label}
        <ChevronDownIcon
          className={cn(
            "w-3.5 h-3.5 text-text-muted transition-transform duration-180",
            isOpen && "rotate-180 text-text-primary"
          )}
        />
      </button>

      <div
        className={cn(
          "absolute top-full left-0 pt-3 z-50 transition-[opacity,transform,visibility] duration-170 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-1.5 pointer-events-none"
        )}
      >
        <div
          id={id}
          role="region"
          aria-label={label}
          className="w-[356px] p-2 rounded-[10px] bg-surface-1 border border-border-default shadow-[0_20px_44px_-16px_rgba(0,0,0,0.8)]"
        >
          {items.map((item) => {
            const isInternal = item.href.startsWith("/");
            const inner = (
              <>
                <span
                  className="w-7 h-7 rounded-[4px] border border-border-default bg-subtle grid place-items-center text-accent-bright"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <span>
                  <span className="block text-[0.88rem] font-medium text-text-primary leading-[1.25]">
                    {item.title}
                  </span>
                  <span className="block text-[0.78rem] text-text-muted mt-0.5 leading-[1.4]">
                    {item.description}
                  </span>
                </span>
              </>
            );
            const itemClasses =
              "grid grid-cols-[28px_1fr] gap-2.5 items-start p-2.5 rounded-[6px] hover:bg-surface-2 transition-colors duration-140";

            return isInternal ? (
              <Link key={item.title} href={item.href} onClick={onSelect} className={itemClasses}>
                {inner}
              </Link>
            ) : (
              <a key={item.title} href={item.href} onClick={onSelect} className={itemClasses}>
                {inner}
              </a>
            );
          })}
        </div>
      </div>
    </li>
  );
}

export function SiteHeader() {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMenu = (key: Exclude<DropdownKey, null>) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(key);
  };

  const scheduleCloseMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
      closeTimerRef.current = null;
    }, 120);
  };

  const closeMenuNow = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(null);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-locked", mobileOpen);
    return () => document.body.classList.remove("nav-locked");
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-40 bg-canvas/85 backdrop-blur-xl border-b border-border-subtle"
      >
        <Container className="flex items-center justify-between h-[76px] gap-6">
          <div className="flex items-center min-w-0">
            <BrandMark href="#top" size="lg" />
          </div>

          <nav aria-label="Primary navigation" className="hidden min-[861px]:flex items-center justify-center">
            <ul className="flex items-center gap-1 list-none m-0 p-1 rounded-full bg-surface-1/85 border border-border-default/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
              <NavDropdown
                id="dd-product"
                label="Product"
                items={PRODUCT_ITEMS}
                isOpen={openDropdown === "product"}
                onOpen={() => openMenu("product")}
                onClose={scheduleCloseMenu}
                onToggle={() =>
                  setOpenDropdown((prev) => (prev === "product" ? null : "product"))
                }
                onSelect={closeMenuNow}
              />
              <li>
                <a
                  href="#workflow"
                  className="inline-flex items-center h-9 px-4 rounded-full text-[0.92rem] font-medium text-text-secondary hover:text-text-primary hover:bg-surface-2 transition-colors duration-150"
                >
                  Workflow
                </a>
              </li>
              <li>
                <a
                  href="#architecture"
                  className="inline-flex items-center h-9 px-4 rounded-full text-[0.92rem] font-medium text-text-secondary hover:text-text-primary hover:bg-surface-2 transition-colors duration-150"
                >
                  Architecture
                </a>
              </li>
              <NavDropdown
                id="dd-resources"
                label="Resources"
                items={RESOURCE_ITEMS}
                isOpen={openDropdown === "resources"}
                onOpen={() => openMenu("resources")}
                onClose={scheduleCloseMenu}
                onToggle={() =>
                  setOpenDropdown((prev) => (prev === "resources" ? null : "resources"))
                }
                onSelect={closeMenuNow}
              />
            </ul>
          </nav>

          <div className="hidden min-[861px]:flex items-center gap-2.5 shrink-0">
            <Button
              variant="ghost"
              size="md"
              href="/auth?mode=signin"
              className="h-10 px-4 text-[0.92rem] rounded-lg border border-transparent hover:border-border-default"
            >
              Log in
            </Button>
            <Button
              variant="primary"
              size="md"
              href="/auth?mode=signup"
              className="h-10 px-5 text-[0.92rem] rounded-lg"
              iconRight={
                <ArrowRightIcon className="w-4 h-4 transition-transform duration-180 group-hover:translate-x-0.5" />
              }
            >
              Get Started
            </Button>
          </div>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobDrawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-[861px]:hidden w-10 h-10 rounded-lg border border-border-default bg-surface-1 text-text-primary items-center justify-center cursor-pointer hover:bg-surface-2 transition-colors duration-150"
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </Container>
      </header>

      {/* Mobile Drawer */}
      <div
        id="mobDrawer"
        aria-label="Mobile navigation"
        className={cn(
          "fixed inset-x-0 top-[76px] bottom-0 bg-canvas z-39 px-[clamp(20px,4vw,32px)] pt-5 pb-8 overflow-y-auto border-t border-border-subtle flex-col justify-between gap-6 min-[861px]:hidden",
          mobileOpen ? "flex" : "hidden"
        )}
      >
        <div>
          <div className="mb-5">
            <span className="block font-mono text-[0.72rem] tracking-[0.08em] uppercase text-text-muted mb-2">
              Platform
            </span>
            <div className="flex flex-col">
              {[
                { href: "#product", label: "Workspace Preview", meta: "Interactive" },
                { href: "#capabilities", label: "Capabilities", meta: "Builder, Env, OpenAPI, RBAC" },
                { href: "#testing", label: "Testing & Analytics", meta: "Assertions & Latency" },
                { href: "#workflow", label: "Workflow", meta: "6-step lifecycle" },
                { href: "#architecture", label: "Distributed Architecture", meta: "FastAPI, Redis, Celery" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3 text-[1rem] text-text-primary border-b border-border-subtle"
                >
                  {link.label}
                  <span className="text-[0.8rem] text-text-muted">{link.meta}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="mb-5">
            <span className="block font-mono text-[0.72rem] tracking-[0.08em] uppercase text-text-muted mb-2">
              Resources
            </span>
            <div className="flex flex-col">
              <Link
                href="/docs"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-3 text-[1rem] text-text-primary border-b border-border-subtle"
              >
                Documentation
                <span className="text-[0.8rem] text-text-muted">Guides &amp; Specs</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-border-subtle">
          <Button variant="default" href="/auth?mode=signin" onClick={() => setMobileOpen(false)}>
            Log in
          </Button>
          <Button variant="primary" href="/auth?mode=signup" onClick={() => setMobileOpen(false)}>
            Get Started
          </Button>
        </div>
      </div>
    </>
  );
}
