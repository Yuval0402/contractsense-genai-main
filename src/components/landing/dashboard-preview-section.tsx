export function DashboardPreviewSection() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        <div className="mb-12 max-w-3xl">
          <span className="mb-6 inline-flex items-center gap-3 font-mono text-sm text-muted-foreground">
            <span className="h-px w-8 bg-foreground/30" />
            Illustrative report
          </span>
          <h2 className="mb-6 font-display text-4xl tracking-tight lg:text-6xl">
            Findings you can review.
          </h2>
          <p className="text-muted-foreground">
            Example content below shows the report format. It is not a real
            contract review or a claim about model accuracy.
          </p>
        </div>

        <div className="rounded-2xl border border-foreground/10 bg-background p-6 shadow-2xl lg:p-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-foreground/10 pb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Sample service agreement
              </p>
              <h3 className="mt-2 font-display text-2xl">Illustrative review</h3>
            </div>
            <span className="rounded-full border border-foreground/15 px-3 py-1 text-xs text-muted-foreground">
              Example only
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h4 className="mb-3 text-sm font-medium">Executive summary</h4>
              <p className="text-sm leading-7 text-muted-foreground">
                This example agreement describes services, payment terms, and
                how either party may end the relationship. Review the liability
                and termination language before signing.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-rose-500/10 px-3 py-1 text-rose-700">High risk</span>
                <span className="rounded-full bg-amber-500/10 px-3 py-1 text-amber-700">Medium risk</span>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-emerald-700">Low risk</span>
              </div>
            </div>

            <article className="rounded-xl border border-foreground/10 p-5 lg:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-medium">Limitation of liability</h4>
                <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs text-amber-700">
                  Medium risk
                </span>
              </div>
              <div className="space-y-4 text-sm leading-6">
                <div>
                  <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Plain English
                  </p>
                  <p>The clause limits some claims, but the cap and exceptions should be checked against the rest of the agreement.</p>
                </div>
                <div>
                  <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Suggested action
                  </p>
                  <p>Confirm which claims are excluded from the cap and whether the limit is acceptable for this deal.</p>
                </div>
              </div>
            </article>
          </div>
          <p className="mt-8 border-t border-foreground/10 pt-5 text-xs leading-5 text-muted-foreground">
            AI-generated reviews may miss important terms or contain errors. Always
            compare findings with the original contract and seek qualified legal advice.
          </p>
        </div>
      </div>
    </section>
  );
}
