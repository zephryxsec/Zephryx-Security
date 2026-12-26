import Link from 'next/link';
import { DISCLOSURE, LEGAL, MAILBOX, MODE, NAV, NETWORK, SITE, SOCIALS } from '@/lib/site';

const HEADING = 'mb-3 font-mono text-[15px] font-semibold text-ink';
const LINK = 'inline-block py-1 font-mono text-[14.5px] text-ink-dim transition-colors hover:text-red-blood';

function Sites({ title, links }: { title: string; links: ReadonlyArray<{ href: string; name: string; note: string }> }) {
  return (
    <nav aria-label={title}>
      <h2 className={HEADING}>{title}</h2>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} target="_blank" rel="noopener noreferrer" className="group block">
              <span className="font-mono text-[14.5px] text-ink-dim transition-colors group-hover:text-red-blood">
                {l.name}
              </span>
              <span className="mt-0.5 block text-[14px] leading-snug text-ink-faint">{l.note}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** `site-foot__in` takes the page gutter from globals.css. */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="site-foot__in py-14">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-x-8 gap-y-10">
          <div>
            <p className="font-mono text-[17px] font-bold tracking-tight text-ink">{SITE.domain}</p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink-dim">{SITE.tagline}</p>
            <p className="mt-3">
              <a href={`mailto:${MAILBOX.address}`} className={LINK}>
                {MAILBOX.address}
              </a>
            </p>
            {LEGAL ? <p className="mt-3 text-[15px] leading-relaxed text-ink-dim">{LEGAL.line}</p> : null}
          </div>

          <nav aria-label="Footer">
            <h2 className={HEADING}>Pages</h2>
            <ul>
              {NAV.filter((item) => !item.external).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={LINK}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={DISCLOSURE.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                  {DISCLOSURE.label}
                </a>
              </li>
              <li>
                <Link href="/privacy/" className={LINK}>
                  Privacy
                </Link>
              </li>
            </ul>
          </nav>

          <Sites title="Network" links={NETWORK.map((s) => ({ href: s.href, name: s.host, note: s.blurb }))} />
          <Sites title="Verify the work" links={SOCIALS.map((s) => ({ href: s.href, name: s.label, note: s.handle }))} />
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-line pt-6 text-[14px] text-ink-faint">
          <p>
            © {year} {SITE.parentName}. All rights reserved.
          </p>
          <p>{MODE.status}</p>
        </div>
      </div>
    </footer>
  );
}
