import { ArrowUpRight, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import ContactFormDialog from '../components/ContactFormDialog';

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

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-10">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-2xl font-bold tracking-tight text-balance">
            Let's build something with integrity.
          </p>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Senior frontend roles and thoughtful engagements — currently based
            in Nigeria but contracted across time zones.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
          <ContactFormDialog
            trigger={
              <span className="inline-flex h-10 items-center gap-1.5 rounded-md bg-foreground px-4 text-sm font-medium text-background transition-opacity hover:opacity-90">
                Contact
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            }
          />
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 font-mono text-xs text-muted-foreground">
        <span>© {year} Abubakar Sadeeq.</span>
        <span>Built with React + TypeScript + Tailwind.</span>
      </div>
    </footer>
  );
}

export default Footer;