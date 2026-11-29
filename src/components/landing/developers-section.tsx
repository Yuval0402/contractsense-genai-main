import Link from "next/link";

const stack = [
  "Next.js and React",
  "Clerk authentication",
  "Supabase Storage and Postgres",
  "Drizzle ORM and Gemini",
];

export function DevelopersSection() {
  return (
    <section id="developers" className="relative overflow-hidden border-t border-foreground/10 py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-12">
        <div>
          <span className="mb-6 inline-flex items-center gap-3 font-mono text-sm text-muted-foreground">
            <span className="h-px w-8 bg-foreground/30" />
            For developers
          </span>
          <h2 className="mb-8 font-display text-4xl tracking-tight lg:text-6xl">
            A web app you can run yourself.
          </h2>
          <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
            This repository contains the ContractSense application. It does not
            currently include a public SDK or developer API. Follow the README
            to configure the services and run the app locally.
          </p>
          <ul className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
            {stack.map((item) => (
              <li key={item} className="border-l border-foreground/20 pl-3">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="self-center border border-foreground/10 bg-foreground/[0.02]">
          <div className="border-b border-foreground/10 px-6 py-4 font-mono text-xs text-muted-foreground">
            Local setup
          </div>
          <pre className="overflow-x-auto p-6 font-mono text-sm leading-8 text-foreground/80">
            <code>{`npm ci
Copy-Item .env.example .env.local
# Add Clerk, Supabase, and Google AI values
npm run dev`}</code>
          </pre>
          <div className="flex flex-wrap gap-6 border-t border-foreground/10 px-6 py-4 text-sm">
            <Link
              href="https://github.com/Yuval0402/contractsense-genai-main/blob/main/README.md"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-muted-foreground"
            >
              Read setup instructions
            </Link>
            <Link
              href="https://github.com/Yuval0402/contractsense-genai-main"
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-foreground"
            >
              View source
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
