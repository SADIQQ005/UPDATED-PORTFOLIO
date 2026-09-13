import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

type Status = {
  label: string;
  className: string;
};

type Project = {
  name: string;
  status: Status;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  links: { label: string; href: string }[];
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

const projects: Project[] = [
  {
    name: 'RoutePay Merchant Portal V2',
    status: {
      label: 'Production · Flagship',
      className: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    },
    tagline:
      'A ground-up rewrite of RoutePay\'s merchant gateway control plane.',
    description:
      'Unifies onboarding, compliance, payments, payouts, recurring billing, disputes, settlement splitting, and a white-label storefront into a single multi-tenant merchant platform.',
    highlights: [
      'OpenID Connect authentication with silent-session renewal, tenant-scoped token injection, and post-redirect recovery.',
      'Role-based access control with team-driven role aggregation and per-merchant authorization scoping.',
      'Tiered KYC/verification flow with business-type-aware document requirements and stepwise verification progress.',
      'Bulk & single payout orchestration, configurable settlement-split allocation, and recurring-plan lifecycle management.',
      'White-label commerce suite — products, variants, inventory, invoicing, public checkout — plus webhook administration.',
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Redux Toolkit',
      'Axios',
      'React Hook Form + Zod',
      'Tailwind CSS',
      'shadcn/ui',
      'Radix UI',
      'Recharts',
      'oidc-client-ts',
      'Azure DevOps',
    ],
    links: [{ label: 'routepay.com', href: 'https://routepay.com/' }],
    mark: (
      <img
        src="/routepay.png"
        alt="RoutePay"
        className="h-10 w-10 rounded-md"
      />
    ),
  },
  {
    name: 'RoutePay Merchant Portal V1',
    status: {
      label: 'Production · Legacy',
      className: 'bg-zinc-100 text-zinc-700 ring-zinc-500/20',
    },
    tagline:
      'The original merchant dashboard that scaled RoutePay\'s 2.0-era merchant base.',
    description:
      'A feature-dense MUI application spanning transaction intelligence, bulk payouts, dispute resolution, compliance, key generation, and settlement operations.',
    highlights: [
      'Compiled transaction reporting and CSV exports with filter composition and normalized search across merchant records.',
      'Settlement-split provisioning with a payer-oriented split display and tooltip-grounded configuration.',
      'QR-code and API-key generation gated on merchant and settlement-account validation state.',
      'Recurring-payment and subscription management, white-labeling, and user-management role filtering.',
    ],
    stack: [
      'React 17',
      'Redux Toolkit',
      'MUI 5',
      'Axios',
      'ApexCharts',
      'CRACO',
      'Jest',
      'oidc-client',
      'Azure DevOps',
    ],
    links: [{ label: 'portal.routepay.com', href: 'https://portal.routepay.com/' }],
    mark: (
      <img
        src="/routepay.png"
        alt="RoutePay"
        className="h-10 w-10 rounded-md"
      />
    ),
  },
  {
    name: 'RouteLink Teller Portal (BaaS)',
    status: {
      label: 'Production · Internal',
      className: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    },
    tagline:
      'A branch-operations console for RouteLink\'s banking-as-a-service platform.',
    description:
      'Internal teller console for initiating and approving customer transfers — gauging branch balances and daily flow, enforcing maker–checker discipline, and keeping a full audit trail.',
    highlights: [
      'Maker–checker approval matrix with supporting-document attestation and role-based transfer ceilings.',
      'Beneficiary name enquiry and source-account balance verification inline in the transfer flow.',
      'Branch balance tracking with daily flow analytics, reconciliation exports, and audit-trail surfaces.',
      'Wired to RouteOps BaaS APIs with a graceful offline fallback when the backend is unreachable.',
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'TanStack Query',
      'Redux Toolkit',
      'React Hook Form + Zod',
      'Tailwind CSS',
      'Radix UI',
      'MSAL / Azure AD',
      'Recharts',
    ],
    links: [{ label: 'github.com/SADIQQ005/RouteLink.Teller.Console', href: 'https://github.com/SADIQQ005/RouteLink.Teller.Console' }],
    mark: (
      <img
        src="/routelink-favicon.png"
        alt="RouteLink"
        className="h-10 w-10 rounded-md"
      />
    ),
  },
  {
    name: 'RoutePay Now',
    status: {
      label: 'In development',
      className: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    },
    tagline:
      'A consumer-first bills-payment app on top of the RoutePay rails.',
    description:
      'The B2C companion to the merchant platform — letting consumers pay airtime, data, and utilities on the go through RoutePay\'s payment infrastructure.',
    highlights: [
      'Mobile-first, multi-biller checkout pipeline abstracting RoutePay\'s payment rails.',
      'Component-led architecture and shared request patterns with the merchant stack.',
      'Fast iteration surface designed to fold new biller categories in quickly.',
    ],
    stack: ['React', 'TypeScript', 'Vite'],
    links: [],
    mark: (
      <img
        src="/routepay.png"
        alt="RoutePay Now"
        className="h-10 w-10 rounded-md object-cover"
      />
    ),
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-foreground/20 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          {project.mark}
          <h3 className="text-lg font-semibold tracking-tight">{project.name}</h3>
        </div>
        <span
          className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ring-1 ring-inset ${project.status.className}`}
        >
          {project.status.label}
        </span>
      </div>

      <p className="mt-5 text-sm font-medium text-foreground">{project.tagline}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <ul className="mt-6 flex flex-col gap-2.5">
        {project.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-600" aria-hidden="true" />
            {highlight}
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border pt-5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-muted px-2 py-1 font-mono text-[11px] text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.links.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-amber-600"
              >
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

function FeaturedProjects() {
  return (
    <section id="work" className="scroll-mt-24">
      <SectionHeading
        index="01"
        label="Selected work"
        title="Products built for RoutePay &amp; RouteLink Banking"
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>

      <p className="mt-8 font-mono text-xs text-muted-foreground">
        Legacy codebases remain outside the public domain; reach out for
        architecture walkthroughs and further context.
      </p>
    </section>
  );
}

export default FeaturedProjects;