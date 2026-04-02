import Link from "next/link";
import ExampleCard from "@/components/ExampleCard";
import { EXAMPLES } from "@/lib/examples-data";

export default function ExamplesPage() {
  return (
    <div className="min-h-screen flex flex-col items-center">
      <header className="w-full max-w-[640px] mx-auto px-8 py-6 flex items-center justify-between">
        <span className="text-sm font-semibold tracking-widest text-on-surface-variant uppercase">
          auto-leverage
        </span>
        <Link
          href="/"
          className="text-sm font-medium text-secondary hover:text-on-surface transition-colors"
        >
          Start here
        </Link>
      </header>

      <main className="flex-grow w-full max-w-[900px] px-8 pt-10 md:pt-16 pb-12 flex flex-col gap-8">
        <section className="flex flex-col gap-3">
          <h1 className="text-[24px] font-bold text-on-surface">
            How the loop works in practice
          </h1>
          <p className="text-[15px] text-slate-500">
            Four real-world scenarios — same idea, different domains.
          </p>
        </section>

        <section
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          data-testid="examples-grid"
        >
          {EXAMPLES.map((example) => (
            <ExampleCard key={example.id} {...example} />
          ))}
        </section>
      </main>

      <footer className="w-full flex justify-center pb-12 pt-8">
        <span className="text-xs font-medium uppercase tracking-widest text-secondary opacity-60">
          No account needed.
        </span>
      </footer>
    </div>
  );
}
