import type { ReactNode } from 'react';

type Experience = {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  mark: ReactNode;
};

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

const experiences: Experience[] = [
  {
    company: 'RoutePay Fintech',
    role: 'Senior Frontend Engineer',
    period: 'Current',
    summary:
      'RoutePay is a Nigerian fintech — and RouteLink Microfinance Bank — covering payment gateways, banking-as-a-service, and consumer payments.',
    highlights: [
      'Lead the frontend workstream across the merchant gateway (V1 & V2), the RoutePay Now consumer app, and the RouteLink teller console.',
      'Drove the portal\'s migration from a MUI monolith to a TypeScript-first, feature-scoped architecture.',
      'Partner with product and backend to ship OIDC sign-in, RBAC, KYC/compliance, payouts, recurring billing, and settlement tooling.',
      'Run release trains through Azure DevOps with lint-gated CI and environment-aware configuration.',
    ],
    mark: (
      <img
        src="/routepay.png"
        alt="RoutePay"
        className="h-11 w-11 rounded-md"
      />
    ),
  },
  {
    company: 'Obsync Inc.',
    role: 'Software Development Consultant',
    period: 'Consulting',
    summary:
      'Consulted on software product development, contributing production React and TypeScript across client deliveries.',
    highlights: [
      'Delivered frontend implementations and technical guidance across short-cycle client engagements.',
    ],
    mark: (
      <div className="flex h-11 w-11 items-center justify-center rounded-md bg-foreground">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2C10.3431 2 9 3.34315 9 5V19C9 20.6569 10.3431 22 12 22C13.6569 22 15 20.6569 15 19V5C15 3.34315 13.6569 2 12 2Z"
            stroke="white"
            strokeWidth="2"
          />
          <path
            d="M5 2C3.34315 2 2 3.34315 2 5V19C2 20.6569 3.34315 22 5 22C6.65685 22 8 20.6569 8 19V5C8 3.34315 6.65685 2 5 2Z"
            stroke="white"
            strokeWidth="2"
          />
          <path
            d="M19 2C17.3431 2 16 3.34315 16 5V19C16 20.6569 17.3431 22 19 22C20.6569 22 22 20.6569 22 19V5C22 3.34315 20.6569 2 19 2Z"
            stroke="white"
            strokeWidth="2"
          />
        </svg>
      </div>
    ),
  },
  {
    company: 'Population Council',
    role: 'Frontend Delivery — INGO Aid Program',
    period: 'Program work',
    summary:
      'Contributed frontend delivery for an international NGO\'s aid and research programs.',
    highlights: [
      'Built and maintained web surfaces supporting program operations and data collection.',
    ],
    mark: (
      <img
        src="/population_council.jpeg"
        alt="Population Council"
        className="h-11 w-11 rounded-md object-contain"
      />
    ),
  },
];

function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <div className="grid gap-4 sm:grid-cols-[auto_1fr]">
      <div className="pt-1">{experience.mark}</div>
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-lg font-semibold tracking-tight">
            {experience.role}{' '}
            <span className="font-normal text-muted-foreground">
              · {experience.company}
            </span>
          </h3>
          <span className="font-mono text-xs text-muted-foreground">
            {experience.period}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {experience.summary}
        </p>
        <ul className="mt-4 flex flex-col gap-2.5">
          {experience.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
            >
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-600" aria-hidden="true" />
              {highlight}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Experience() {
  return (
    <section id="experience" className="scroll-mt-24">
      <SectionHeading
        index="02"
        label="Experience"
        title="Where I've made an impact"
      />

      <div className="mt-12 flex flex-col gap-10">
        {experiences.map((experience) => (
          <ExperienceCard key={experience.company} experience={experience} />
        ))}
      </div>
    </section>
  );
}

export default Experience;