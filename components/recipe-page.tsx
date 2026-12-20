import type { Child } from "@takazudo/zfb/zudo-react";

type NavItem = {
  href: string;
  label: string;
  active?: boolean;
};

type RecipeDocumentProps = {
  title: string;
  eyebrow: string;
  heading: string;
  summary: string;
  nav: NavItem[];
  children: Child;
};

type MetricProps = {
  label: string;
  value: string;
  tone?: "green" | "blue" | "amber" | "rose";
};

type PanelProps = {
  title: string;
  children: Child;
};

const toneClass = {
  green: "border-green-line bg-green",
  blue: "border-blue-line bg-blue",
  amber: "border-amber-line bg-amber",
  rose: "border-rose-line bg-rose",
} as const;

export function RecipeDocument({
  title,
  eyebrow,
  heading,
  summary,
  nav,
  children,
}: RecipeDocumentProps) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
      </head>
      <body class={'m-0 min-w-[320px] bg-linear-to-b from-[#f8faf9] via-[#eef5f1] to-[#f7f7fb] font-[Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe_UI",sans-serif] text-ink'}>
        <div class="mx-auto w-[min(1120px,calc(100%_-_32px))] py-6 pb-12 md:py-6">
          <header class="flex flex-col items-start justify-between gap-4 border-b border-line py-3 pb-5 md:flex-row md:items-center">
            <a class="inline-flex items-center gap-2.5 text-[0.95rem] font-strong text-ink no-underline" href="/">
              <span class="inline-grid h-7 w-7 place-items-center rounded-card border border-brand text-brand">
                C
              </span>
              <span>Workers Cache recipe</span>
            </a>
            <nav class="flex flex-wrap justify-start gap-2 md:justify-end" aria-label="Primary">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  class={
                    item.active
                      ? "inline-flex min-h-9 items-center rounded-card border border-brand bg-brand-soft px-3 text-nav font-strong text-brand-ink no-underline"
                      : "inline-flex min-h-9 items-center rounded-card border border-line bg-panel px-3 text-nav font-strong text-ink no-underline"
                  }
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </header>
          <main>
            <section class="grid grid-cols-1 items-end gap-7 py-10 pb-7 md:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.55fr)]">
              <div>
                <p class="mb-2.5 text-eyebrow font-heavy uppercase text-brand-ink">{eyebrow}</p>
                <h1 class="m-0 max-w-[820px] text-title-sm font-strong md:text-title">{heading}</h1>
                <p class="mt-4 max-w-[760px] text-body text-muted">{summary}</p>
              </div>
            </section>
            <div class="grid gap-4">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}

export function Panel({ title, children }: PanelProps) {
  return (
    <section class="min-w-0 rounded-card border border-line bg-panel">
      <header class="border-b border-line px-4 py-3.5">
        <h2 class="m-0 text-body font-strong">{title}</h2>
      </header>
      <div class="overflow-x-auto p-4">{children}</div>
    </section>
  );
}

export function Metrics({ children }: { children: Child }) {
  return <div class="grid grid-cols-[repeat(auto-fit,minmax(min(210px,100%),1fr))] gap-3">{children}</div>;
}

export function Metric({ label, value, tone = "green" }: MetricProps) {
  return (
    <div class={`min-h-24 rounded-card border p-3.5 ${toneClass[tone]}`}>
      <span class="block text-eyebrow font-strong uppercase text-muted">{label}</span>
      <strong class="mt-2 block text-metric text-ink">{value}</strong>
    </div>
  );
}

export function CodeLine({ children }: { children: Child }) {
  return (
    <code class="block overflow-x-auto rounded-card border border-line bg-code-bg px-3 py-2.5 font-[ui-monospace,SFMono-Regular,Menlo,Consolas,monospace] text-[0.9rem] text-code whitespace-nowrap">
      {children}
    </code>
  );
}

export function Note({ children }: { children: Child }) {
  return <div class="border-l-4 border-blue-line bg-blue px-3.5 py-3 text-note">{children}</div>;
}
