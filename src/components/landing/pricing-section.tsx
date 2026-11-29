"use client";

import Link from "next/link";
import { SignUpButton, Show } from "@clerk/nextjs";
import { ArrowRight } from "lucide-react";

export function PricingSection() {
  return (
    <section id="pricing" className="relative border-t border-foreground/10 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2 lg:items-center lg:px-12">
        <div>
          <span className="mb-6 block font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Preview
          </span>
          <h2 className="mb-6 font-display text-5xl tracking-tight text-foreground md:text-6xl">
            Start with a contract.
          </h2>
          <p className="max-w-xl text-lg text-muted-foreground">
            ContractSense is an early-stage project. Online billing, subscription
            plans, and a free-trial flow are not configured yet. To use a hosted
            deployment, the operator must configure Clerk, Supabase, and Google AI.
          </p>
        </div>

        <div className="border border-foreground/15 bg-foreground/[0.02] p-8 lg:p-10">
          <h3 className="mb-3 font-display text-3xl">Contract review workspace</h3>
          <ul className="mb-8 space-y-3 text-sm text-muted-foreground">
            <li>PDF uploads up to 10 MB</li>
            <li>Clause-level risk review and plain-English explanations</li>
            <li>Contract-grounded chat and PDF report export</li>
          </ul>
          <Show when="signed-out">
            <SignUpButton>
              <button className="inline-flex h-12 items-center gap-2 bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-foreground/90">
                Create an account <ArrowRight className="size-4" />
              </button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            <Link
              href="/contracts"
              className="inline-flex h-12 items-center gap-2 bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Open workspace <ArrowRight className="size-4" />
            </Link>
          </Show>
        </div>
      </div>
    </section>
  );
}
