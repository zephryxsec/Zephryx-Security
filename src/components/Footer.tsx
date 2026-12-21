import Link from 'next/link';
import { DISCLOSURE, ENGAGEMENT, LEGAL, MAILBOX, MODE, NAV, NETWORK, SITE, SOCIALS } from '@/lib/site';
import ZephryxMark from '@/components/ZephryxMark';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 mt-32 border-t border-line/70 bg-abyss/60 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.3fr_0.8fr_0.9fr_0.9fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <ZephryxMark size={28} />
              <span className="font-mono text-[15px] font-semibold text-ink">
                zephryx<span className="text-red-blood">/security</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-dim">{SITE.tagline}</p>
            <p className="mt-4 font-mono text-[11px] leading-relaxed text-ink-faint">
              Offensive security from{' '}
              <a
                href={SITE.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-blood hover:text-red-blood"
              >
                {SITE.parentName}
              </a>
              .
            </p>
            <p className="mt-3 font-mono text-[11px] leading-relaxed text-ink-faint">
              <a
                href={`mailto:${MAILBOX.address}`}
                className="text-red-blood hover:text-red-blood"
              >
                {MAILBOX.address}
              </a>
            </p>
            {LEGAL ? <p className="mt-3 text-sm leading-relaxed text-ink-dim">{LEGAL.line}</p> : null}
          </div>

          <nav aria-label="Footer">
            <h3 className="mb-4 font-mono text-[11px] tracking-[0.3em] text-ink-faint">ROUTES</h3>
            <ul className="space-y-2.5">
              {NAV.filter((item) => !item.external).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-baseline gap-1.5 font-mono text-sm text-ink-dim transition-colors hover:text-red-blood"
                  >
                    {item.label}
                    <span className="text-[10px] text-ink-faint transition-colors group-hover:text-red-blood" aria-hidden>
                      {item.cmd}
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={DISCLOSURE.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-sm text-ink-dim transition-colors hover:text-red-blood"
                >
                  {DISCLOSURE.label}
                  <span className="text-ink-faint" aria-hidden>
                    ↗
                  </span>
                </a>
              </li>
              <li>
                <Link
                  href="/privacy/"
                  className="font-mono text-sm text-ink-dim transition-colors hover:text-red-blood"
                >
                  Privacy
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="The Zephryx network">
            <h3 className="mb-4 font-mono text-[11px] tracking-[0.3em] text-ink-faint">NETWORK</h3>
            <ul className="space-y-3.5">
              {NETWORK.map((site) => (
                <li key={site.href}>
                  <a href={site.href} target="_blank" rel="noopener noreferrer" className="group block">
                    <span className="flex items-center gap-1.5 font-mono text-sm text-ink-dim transition-colors group-hover:text-red-blood">
                      {site.host}
                      <span className="text-[10px] text-ink-faint" aria-hidden>
                        ↗
                      </span>
                    </span>
                    <span className="mt-0.5 block text-[11px] text-ink-faint">{site.blurb}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Verify the work">
            <h3 className="mb-4 font-mono text-[11px] tracking-[0.3em] text-ink-faint">VERIFY THE WORK</h3>
            <ul className="space-y-3.5">
              {SOCIALS.map((s) => (
                <li key={s.id}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="group block">
                    <span className="flex items-center gap-1.5 font-mono text-sm text-ink-dim transition-colors group-hover:text-red-blood">
                      {s.label}
                      <span className="text-[10px] text-ink-faint" aria-hidden>
                        ↗
                      </span>
                    </span>
                    <span className="mt-0.5 block text-[11px] text-ink-faint">{s.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line/60 pt-6 font-mono text-[11px] text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {SITE.parentName}. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span
              className={`inline-block h-1.5 w-1.5 rounded-full ${
                ENGAGEMENT.accepting ? 'animate-pulse bg-signal' : 'bg-warn'
              }`}
            />
            {MODE.status}
          </p>
        </div>
      </div>
    </footer>
  );
}
