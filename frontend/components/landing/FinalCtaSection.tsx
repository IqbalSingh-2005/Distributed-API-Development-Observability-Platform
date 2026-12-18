import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCtaSection() {
  return (
    <section className="py-[clamp(56px,7vw,88px)]">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center p-[clamp(28px,4vw,48px)] border border-border-default rounded-[12px] bg-surface-1">
            <div>
              <h2 className="m-0 font-medium tracking-[-0.028em] text-text-primary text-[clamp(1.65rem,2.6vw,2.25rem)] leading-[1.15]">
                Ship reliable APIs from a single team workspace.
              </h2>
              <p className="m-0 mt-2.5 max-w-[48ch] text-[0.95rem] text-text-secondary">
                Start sending requests, importing OpenAPI specifications, and scheduling background health checks in minutes.
              </p>
            </div>

            <div className="flex justify-start lg:justify-end gap-2.5 flex-wrap">
              <Button variant="default" href="/docs">
                Read Documentation
              </Button>
              <Button
                variant="primary"
                href="/auth?mode=signup"
                iconRight={
                  <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-180 group-hover:translate-x-0.5" />
                }
              >
                Get Started
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
