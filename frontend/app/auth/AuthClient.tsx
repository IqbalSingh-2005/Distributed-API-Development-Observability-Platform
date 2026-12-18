"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Text } from "@/components/forms/Text";
import { Badge, MethodBadge } from "@/components/ui/Badge";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { cn } from "@/components/ui/cn";
import {
  ArrowRightIcon,
  ClockIcon,
  EyeIcon,
  EyeOffIcon,
  ListLinesIcon,
  LockIcon,
  ShieldIcon,
} from "@/components/ui/Icons";

const AUTH_SPECS = [
  { icon: <ListLinesIcon className="w-[13px] h-[13px] text-accent-bright" />, label: "HTTP Builder & OpenAPI 3.1" },
  { icon: <ClockIcon className="w-[13px] h-[13px] text-accent-bright" />, label: "Async Celery Monitoring" },
  { icon: <ShieldIcon className="w-[13px] h-[13px] text-accent-bright" />, label: "Role-Based Access Control" },
];

const WORKSPACE_TELEMETRY = [
  { method: "POST" as const, path: "/v1/auth/token", status: "200 OK", meta: "48ms" },
  { method: "GET" as const, path: "/v1/collections/core", status: "200 OK", meta: "112ms" },
  { method: "GET" as const, path: "/v1/monitors/health", status: "ACTIVE", meta: "60s interval" },
];

function PasswordToggle({
  visible,
  onToggle,
}: {
  visible: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={visible ? "Hide password" : "Show password"}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors duration-150 cursor-pointer"
    >
      {visible ? (
        <EyeOffIcon className="w-[18px] h-[18px]" />
      ) : (
        <EyeIcon className="w-[18px] h-[18px]" />
      )}
    </button>
  );
}

export function AuthClient({ initialIsSignup = false }: { initialIsSignup?: boolean }) {
  const searchParams = useSearchParams();
  const modeIsSignup = searchParams.get("mode") === "signup";
  const [isSignup, setIsSignup] = useState(initialIsSignup || modeIsSignup);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const switchMode = (nextSignup: boolean) => {
    if (nextSignup === isSignup) return;
    setIsSignup(nextSignup);
    setShowPassword(false);
    setShowConfirmPassword(false);
    setPassword("");
    setConfirmPassword("");
    setError(null);
    setStatusMessage(null);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setStatusMessage(null);

    if (isSignup) {
      if (!fullName.trim() || !email.trim() || !password) {
        setError("Please fill in all required fields.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
      setStatusMessage("Account details validated. Ready to create your workspace.");
      return;
    }

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }
    setStatusMessage("Credentials validated. Ready to sign in.");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[linear-gradient(to_bottom,rgba(59,130,246,0.05)_0%,transparent_360px)] bg-canvas text-text-primary">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-canvas/85 backdrop-blur-xl border-b border-border-subtle">
        <Container className="flex items-center justify-between h-[76px] gap-4">
          <BrandMark href="/" size="lg" />
          <div className="flex items-center gap-3">
            <Badge tone="neutral" bordered className="hidden sm:inline-flex">
              <LockIcon className="w-3 h-3 text-accent-bright" />
              Encrypted Session
            </Badge>
            <Button variant="ghost" size="sm" href="/">
              Back to home
            </Button>
          </div>
        </Container>
      </header>

      {/* Main Split Hero Layout */}
      <main className="flex-1 flex items-center py-[clamp(32px,5vw,64px)]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-10 lg:gap-[clamp(32px,5vw,72px)] items-center">
            {/* Left Column — Hero Context & Live Preview */}
            <div className="animate-rise-1">
              <Eyebrow dot>DADop Workspace Access</Eyebrow>
              <h1 className="m-0 font-medium tracking-[-0.028em] text-text-primary text-[clamp(2rem,3.3vw,2.95rem)] leading-[1.08]">
                {isSignup
                  ? "Create your workspace and start shipping."
                  : "Sign in to your API engineering workspace."}
              </h1>
              <p className="m-0 mt-4 text-[0.98rem] leading-[1.6] text-text-secondary max-w-[46ch]">
                {isSignup
                  ? "Set up collections, manage scoped environment secrets, and schedule background API health checks in minutes."
                  : "Pick up right where you left off with shared collections, automated test assertions, and continuous Celery monitors."}
              </p>

              <div
                aria-label="Platform capabilities"
                className="flex flex-wrap gap-x-[22px] gap-y-2.5 mt-6 pt-5 border-t border-border-subtle font-mono text-[0.76rem] text-text-muted"
              >
                {AUTH_SPECS.map((spec) => (
                  <span key={spec.label} className="inline-flex items-center gap-[7px]">
                    {spec.icon}
                    {spec.label}
                  </span>
                ))}
              </div>

              {/* Hero-matched Workbench Telemetry Card */}
              <div className="hidden sm:block mt-8 rounded-[12px] border border-border-default bg-surface-1 overflow-hidden shadow-[0_24px_60px_-28px_rgba(0,0,0,0.75)]">
                <div className="flex items-center justify-between px-4 py-2.5 bg-subtle border-b border-border-subtle">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-ok" aria-hidden="true" />
                    <span className="font-mono text-[0.74rem] text-text-secondary">
                      production · api.dadop.dev
                    </span>
                  </div>
                  <Badge tone="ok" bordered>
                    All Systems Operational
                  </Badge>
                </div>

                <div className="divide-y divide-border-subtle">
                  {WORKSPACE_TELEMETRY.map((row) => (
                    <div
                      key={row.path}
                      className="flex items-center justify-between gap-4 px-4 py-3 font-mono text-[0.78rem]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <MethodBadge method={row.method} />
                        <span className="text-text-primary truncate">{row.path}</span>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-ok">{row.status}</span>
                        <span className="text-text-dim">{row.meta}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column — Auth Card */}
            <div className="animate-rise-2 w-full max-w-[480px] lg:max-w-none lg:ml-auto">
              <div className="rounded-[12px] border border-border-default bg-surface-1 overflow-hidden shadow-[0_28px_70px_-28px_rgba(0,0,0,0.85)]">
                {/* Card Header Bar with Mode Switcher */}
                <div className="flex items-center justify-between gap-3 px-6 py-3.5 bg-subtle border-b border-border-subtle">
                  <div className="flex items-center gap-2 font-mono text-[0.74rem] text-text-muted">
                    <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                    <span>{isSignup ? "auth / register" : "auth / session"}</span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Authentication mode"
                    className="inline-flex items-center p-0.5 rounded-[7px] bg-canvas border border-border-default"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={!isSignup}
                      onClick={() => switchMode(false)}
                      className={cn(
                        "px-3 py-1 rounded-[5px] text-[0.78rem] font-medium transition-colors duration-150 cursor-pointer",
                        !isSignup
                          ? "bg-surface-2 text-text-primary"
                          : "text-text-muted hover:text-text-secondary"
                      )}
                    >
                      Sign in
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isSignup}
                      onClick={() => switchMode(true)}
                      className={cn(
                        "px-3 py-1 rounded-[5px] text-[0.78rem] font-medium transition-colors duration-150 cursor-pointer",
                        isSignup
                          ? "bg-surface-2 text-text-primary"
                          : "text-text-muted hover:text-text-secondary"
                      )}
                    >
                      Create account
                    </button>
                  </div>
                </div>

                {/* Form Body */}
                <div className="p-6 sm:p-8">
                  <h2 className="m-0 text-[1.35rem] font-medium tracking-[-0.02em] text-text-primary">
                    {isSignup ? "Create your DADop account" : "Welcome back"}
                  </h2>
                  <p className="m-0 mt-1.5 mb-6 text-[0.88rem] text-text-muted">
                    {isSignup
                      ? "Enter your details below to provision your workspace."
                      : "Enter your credentials to access your workspace."}
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {isSignup && (
                      <Text
                        label="Full name"
                        type="text"
                        name="fullName"
                        placeholder="Jane Doe"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                      />
                    )}

                    <Text
                      label="Email address"
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />

                    <Text
                      label="Password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder={isSignup ? "Create a password" : "Enter your password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      labelRight={
                        !isSignup ? (
                          <Link
                            href="/forgot-password"
                            className="text-[0.82rem] text-accent-bright hover:text-accent-hover transition-colors"
                          >
                            Forgot password?
                          </Link>
                        ) : undefined
                      }
                      rightElement={
                        <PasswordToggle
                          visible={showPassword}
                          onToggle={() => setShowPassword((prev) => !prev)}
                        />
                      }
                    />

                    {isSignup && (
                      <Text
                        label="Confirm password"
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        placeholder="Confirm your password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        rightElement={
                          <PasswordToggle
                            visible={showConfirmPassword}
                            onToggle={() => setShowConfirmPassword((prev) => !prev)}
                          />
                        }
                      />
                    )}

                    {!isSignup && (
                      <label className="flex items-center gap-2.5 pt-0.5 text-[0.84rem] text-text-secondary cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="w-4 h-4 rounded border-border-default bg-canvas accent-accent cursor-pointer"
                        />
                        Remember this device
                      </label>
                    )}

                    {error && (
                      <div
                        role="alert"
                        className="px-3.5 py-2.5 rounded-[8px] border border-err/30 bg-err/12 text-[0.84rem] text-err"
                      >
                        {error}
                      </div>
                    )}

                    {statusMessage && (
                      <div
                        role="status"
                        className="px-3.5 py-2.5 rounded-[8px] border border-ok/30 bg-ok/12 text-[0.84rem] text-ok"
                      >
                        {statusMessage}
                      </div>
                    )}

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-full mt-2"
                      iconRight={
                        <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-180 group-hover:translate-x-0.5" />
                      }
                    >
                      {isSignup ? "Create account" : "Sign in"}
                    </Button>
                  </form>

                  <div className="flex items-center gap-4 my-5">
                    <div className="h-px bg-border-subtle flex-1" />
                    <span className="font-mono text-[0.7rem] tracking-[0.08em] text-text-dim">
                      OR
                    </span>
                    <div className="h-px bg-border-subtle flex-1" />
                  </div>

                  <Button variant="default" size="md" type="button" className="w-full">
                    Continue with GitHub
                  </Button>

                  <p className="m-0 text-center text-[0.85rem] text-text-muted mt-6">
                    {isSignup ? "Already have an account?" : "Don\u2019t have an account?"}{" "}
                    <button
                      type="button"
                      onClick={() => switchMode(!isSignup)}
                      className="text-accent-bright hover:underline font-medium cursor-pointer"
                    >
                      {isSignup ? "Sign in" : "Create account"}
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </main>

      {/* Footer Strip */}
      <footer className="border-t border-border-subtle py-4 text-[0.8rem] text-text-muted">
        <Container className="flex items-center justify-between gap-3 flex-wrap">
          <span>© 2026 DADop</span>
          <span className="font-mono">FastAPI · PostgreSQL · Redis · Celery</span>
        </Container>
      </footer>
    </div>
  );
}
