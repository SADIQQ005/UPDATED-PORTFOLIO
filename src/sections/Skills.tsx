const GROUPS: { title: string; note: string; items: string[] }[] = [
  {
    title: 'Core Engineering',
    note: 'Everyday languages and foundations.',
    items: ['React 19', 'TypeScript', 'Next.js', 'JavaScript (ES2020+)', 'HTML', 'CSS'],
  },
  {
    title: 'State & Data',
    note: 'Predictable state and typed data contracts.',
    items: ['Redux Toolkit', 'TanStack Query', 'React Hook Form', 'Zod', 'Axios'],
  },
  {
    title: 'Interface Systems',
    note: 'Design primitives and data-visualization.',
    items: ['Tailwind CSS', 'shadcn/ui', 'Radix UI', 'MUI 5', 'Recharts', 'ApexCharts'],
  },
  {
    title: 'Platform & Delivery',
    note: 'Auth, tenancy, and shipping rails.',
    items: ['OIDC (oidc-client-ts)', 'MSAL / Azure AD', 'RBAC & multi-tenancy', 'Azure DevOps CI/CD', 'Vite', 'Git'],
  },
];

function SectionHeading({
  index,
  label,
  title,
}: {
  index: string;
  label: string;
  title: string;
}) {
  return (
    <div className="flex flex-col gap-4">
      <p className="font-mono text-xs font-semibold tracking-[0.25em] text-amber-600 uppercase">
        {index} / {label}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function Skills() {
  return (
    <section id="stack" className="scroll-mt-24">
      <SectionHeading
        index="03"
        label="Stack"
        title="A capability map, not a keyword dump"
      />

      <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
        {GROUPS.map((group) => (
          <div key={group.title} className="bg-card p-6 sm:p-7">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-foreground uppercase">
              {group.title}
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground">{group.note}</p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-muted px-2 py-1 font-mono text-xs text-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {[
          'Clean, ordered interfaces',
          'Accessible by default',
          'Performance under load',
          'Security-conscious flows',
          'Incremental delivery',
        ].map((value) => (
          <span
            key={value}
            className="rounded-full border px-3.5 py-1.5 text-xs text-muted-foreground"
          >
            {value}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Skills;