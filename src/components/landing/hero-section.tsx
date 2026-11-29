import Link from "next/link";
import { Show, SignInButton, SignUpButton } from "@clerk/nextjs";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSphere } from "./animated-sphere";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-1/2 h-[600px] w-[600px] -translate-y-1/2 opacity-25 lg:h-[800px] lg:w-[800px]">
        <AnimatedSphere />
      </div>
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-20">
        {[...Array(8)].map((_, index) => (
          <div
            key={`h-${index}`}
            className="absolute left-0 right-0 h-px bg-foreground/10"
            style={{ top: `${12.5 * (index + 1)}%` }}
          />
        ))}
        {[...Array(12)].map((_, index) => (
          <div
            key={`v-${index}`}
            className="absolute bottom-0 top-0 w-px bg-foreground/10"
            style={{ left: `${(100 / 12) * (index + 1)}%` }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 py-32 lg:px-12 lg:py-40">
        <div className="mb-8 inline-flex items-center gap-3 font-mono text-sm text-muted-foreground">
          <span className="h-px w-8 bg-foreground/30" />
          AI-assisted contract review
        </div>

        <div className="mb-10 max-w-5xl">
          <h1 className="font-display text-[clamp(2.75rem,9vw,7rem)] leading-[0.95] tracking-tight">
            Review PDF contracts
            <br />
            with more context.
          </h1>
        </div>

        <div className="grid items-end gap-10 lg:grid-cols-2 lg:gap-24">
          <p className="max-w-xl text-xl leading-relaxed text-muted-foreground lg:text-2xl">
            Get clause-level risk findings, plain-English explanations, a summary,
            and a chat that uses relevant passages from your contract.
          </p>

          <div className="flex flex-col items-start gap-4 sm:flex-row">
            <Show when="signed-out">
              <SignUpButton>
                <Button size="lg" className="h-14 rounded-full bg-foreground px-8 text-base text-background hover:bg-foreground/90">
                  Create an account
                  <ArrowRight className="ml-2 size-4" />
                </Button>
              </SignUpButton>
              <SignInButton>
                <Button size="lg" variant="outline" className="h-14 rounded-full border-foreground/20 px-8 text-base hover:bg-foreground/5">
                  Sign in
                </Button>
              </SignInButton>
            </Show>
            <Show when="signed-in">
              <Button size="lg" className="h-14 rounded-full bg-foreground px-8 text-base text-background hover:bg-foreground/90" asChild>
                <Link href="/contracts">
                  Open workspace
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </Show>
          </div>
        </div>

        <p className="mt-8 max-w-2xl text-sm leading-6 text-muted-foreground">
          Text-based PDFs up to 10 MB. AI-generated findings can be incomplete or
          incorrect and are not legal advice.
        </p>
      </div>
    </section>
  );
}
