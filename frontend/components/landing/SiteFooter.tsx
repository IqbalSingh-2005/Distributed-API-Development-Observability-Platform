import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";

interface FooterColumn {
  heading: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}

const FOOTER_COLUMNS: ReadonlyArray<FooterColumn> = [
  {
    heading: "Platform",
    links: [
      { label: "Workspace Preview", href: "#product" },
      { label: "Capabilities", href: "#capabilities" },
      { label: "Testing & Analytics", href: "#testing" },
    ],
  },
  {
    heading: "Engineering",
    links: [
      { label: "Workflow", href: "#workflow" },
      { label: "Architecture", href: "#architecture" },
      { label: "Documentation", href: "/docs" },
    ],
  },
  {
    heading: "Account & Legal",
    links: [
      { label: "Log in", href: "/auth?mode=signin" },
      { label: "Get Started", href: "/auth?mode=signup" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border-subtle pt-[52px] pb-9 bg-canvas text-[0.86rem]">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 min-[861px]:grid-cols-[2fr_1fr_1fr_1fr] gap-8">
          <div>
            <BrandMark size="sm" className="mb-2.5" />
            <p className="m-0 max-w-[34ch] text-[0.85rem] text-text-muted">
              Web-based API engineering workspace combining request execution, automated testing, background monitoring, and team access control.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="m-0 mb-3 font-mono text-[0.74rem] uppercase tracking-[0.06em] text-text-muted">
                {col.heading}
              </h4>
              {col.links.map((link) => {
                const isInternal = link.href.startsWith("/");
                const linkClass =
                  "block py-1 text-text-secondary hover:text-text-primary transition-colors duration-140";
                return isInternal ? (
                  <Link key={link.label} href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                ) : (
                  <a key={link.label} href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                );
              })}
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center gap-3 mt-10 pt-5 border-t border-border-subtle text-[0.8rem] text-text-muted flex-wrap">
          <span>© 2026 DADop</span>
          <span className="font-mono">FastAPI · PostgreSQL · Redis · Celery</span>
        </div>
      </Container>
    </footer>
  );
}
