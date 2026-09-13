import { ArrowDown, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import ContactFormDialog from '../components/ContactFormDialog';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
];

const SOCIALS = [
  {
    label: 'GitHub',
    href: 'https://github.com/SADIQQ005',
    Icon: Github,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/suleimanabubakarsadeeq',
    Icon: Linkedin,
  },
  {
    label: 'X',
    href: 'https://x.com/shadik411',
    Icon: Twitter,
  },
  {
    label: 'Email',
    href: 'mailto:abusadiqq005@gmail.com',
    Icon: Mail,
  },
];

function Header() {
  return (
    <header className="pt-8">
      <nav className="flex items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-3 font-mono text-sm font-semibold tracking-tight"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-foreground text-background">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 4L20 20H4L12 4Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          sadeeq.dev
        </a>

        <div className="hidden items-center gap-8 sm:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-8 sm:flex">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
          <ContactFormDialog
            trigger={
              <span className="rounded-md bg-foreground px-3.5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90">
                Get in touch
              </span>
            }
          />
        </div>
      </nav>

      <div className="pt-24 pb-16 sm:pt-32">
        <p className="font-mono text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">
          Senior Frontend Engineer — Fintech &amp; B2B SaaS
        </p>

        <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-balance sm:text-6xl">
          Abubakar Sadeeq
        </h1>
        <p className="mt-3 font-mono text-sm text-muted-foreground">
          @sadeeq.____ — I build high-integrity web platforms that move money.
        </p>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground text-balance">
          Production-grade frontend engineering across payments, banking, and
          B2B SaaS. I design and ship merchant dashboards, bank teller consoles,
          and consumer payments apps — working in React, TypeScript, and Next.js
          with a focus on architecture, accessibility, and performance at
          scale. Currently leading the frontend workstream at{' '}
          <a
            href="https://routepay.com/"
            target="_blank"
            rel="noreferrer"
            className="text-foreground underline underline-offset-4 decoration-1 transition-colors hover:text-amber-600"
          >
            RoutePay Fintech
          </a>
          .
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-md bg-foreground px-5 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90"
          >
            Selected work
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
          <span className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm text-muted-foreground">
            <span
              className="relative flex h-2 w-2"
              aria-hidden="true"
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to senior frontend roles
          </span>
        </div>
      </div>
    </header>
  );
}

export default Header;