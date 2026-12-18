import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon, ClockIcon, ListLinesIcon, ShieldIcon } from "@/components/ui/Icons";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { ApiWorkbench } from "./ApiWorkbench";

const HERO_SPECS = [
  { icon: <ListLinesIcon className="w-[13px] h-[13px] text-accent-bright" />, label: "HTTP Builder & OpenAPI 3.1" },
  { icon: <ClockIcon className="w-[13px] h-[13px] text-accent-bright" />, label: "Async Celery Monitoring" },
  { icon: <ShieldIcon className="w-[13px] h-[13px] text-accent-bright" />, label: "Role-Based Access Control" },
];

export function HeroSection() {
  return (
    <section
      id="product"
      className="pt-[clamp(36px,4.5vw,54px)] pb-14 border-b border-border-subtle bg-[linear-gradient(to_bottom,rgba(59,130,246,0.04)_0%,transparent_320px)] bg-canvas"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_0.78fr] gap-5 lg:gap-[clamp(24px,4vw,56px)] items-end">
          <div className="animate-rise-1">
            <Eyebrow dot>API Engineering Workspace</Eyebrow>
            <h1 className="m-0 font-medium tracking-[-0.028em] text-text-primary text-[clamp(2.15rem,3.6vw,3.15rem)] leading-[1.08]">
              Build, test, and monitor every API from one workspace.
            </h1>

            <div
              aria-label="Core platform architecture"
              className="flex flex-wrap gap-x-[22px] gap-y-2.5 mt-5 pt-4 border-t border-border-subtle font-mono text-[0.76rem] text-text-muted"
            >
              {HERO_SPECS.map((spec) => (
                <span key={spec.label} className="inline-flex items-center gap-[7px]">
                  {spec.icon}
                  {spec.label}
                </span>
              ))}
            </div>
          </div>

          <div className="animate-rise-2">
            <p className="m-0 text-[0.98rem] leading-[1.6] text-text-secondary mb-5 max-w-[44ch]">
              Compose requests, resolve environment variables safely, validate response assertions, and schedule background checks that keep running after you close the browser tab.
            </p>
            <div className="flex items-center gap-2.5 flex-wrap">
              <Button
                variant="primary"
                href="/auth?mode=signup"
                iconRight={
                  <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-180 group-hover:translate-x-0.5" />
                }
              >
                Get Started
              </Button>
              <Button variant="default" href="#capabilities">
                Explore Platform
              </Button>
            </div>
          </div>
        </div>

        <ApiWorkbench />
      </Container>
    </section>
  );
}
