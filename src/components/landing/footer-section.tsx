import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatedWave } from "./animated-wave";

const footerLinks = {
  Product: [
    { name: "Features", href: "#features" },
    { name: "How it works", href: "#how-it-works" },
    { name: "Security", href: "#security" },
    { name: "FAQ", href: "#faq" },
  ],
  Project: [
    {
      name: "Setup guide",
      href: "https://github.com/Yuval0402/contractsense-genai-main/blob/main/README.md",
    },
    { name: "Source code", href: "https://github.com/Yuval0402/contractsense-genai-main" },
    {
      name: "Report an issue",
      href: "https://github.com/Yuval0402/contractsense-genai-main/issues",
    },
  ],
};

export function FooterSection() {
  return (
    <footer className="relative border-t border-foreground/10">
      <div className="pointer-events-none absolute inset-0 h-64 overflow-hidden opacity-20">
        <AnimatedWave />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid grid-cols-2 gap-12 py-16 lg:grid-cols-6 lg:py-24">
          <div className="col-span-2">
            <Link href="/" className="mb-6 inline-flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-lg bg-foreground">
                <svg viewBox="0 0 24 24" className="size-5 text-background" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path d="M14 2v6h6" />
                  <path d="M16 13H8" />
                  <path d="M16 17H8" />
                  <path d="M10 9H8" />
                </svg>
              </div>
              <span className="font-display text-xl">ContractSense</span>
            </Link>
            <p className="max-w-xs leading-relaxed text-muted-foreground">
              An early-stage app for AI-assisted PDF contract review. Generated
              findings are informational and do not replace legal advice.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-6 text-sm font-medium">{title}</h3>
              <ul className="space-y-4">
                {links.map((link) => {
                  const isExternal = link.href.startsWith("https://");
                  const content = (
                    <>
                      {link.name}
                      {isExternal ? <ArrowUpRight className="size-3" aria-hidden="true" /> : null}
                    </>
                  );

                  return (
                    <li key={link.name}>
                      {isExternal ? (
                        <a href={link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground">
                          {content}
                        </a>
                      ) : (
                        <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                          {link.name}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-foreground/10 py-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} ContractSense. Early-stage project.
          </p>
          <p className="text-sm text-muted-foreground">
            Review AI findings against the original contract.
          </p>
        </div>
      </div>
    </footer>
  );
}
