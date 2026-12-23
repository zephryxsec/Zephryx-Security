import type { Metadata } from 'next';
import Cta from '@/components/Cta';
import { MAILBOX, PUBLIC_WORK, SITE, SOCIALS } from '@/lib/site';
import Reveal from '@/components/Reveal';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'About',
  description:
    'Zephryx Security is run by the person behind zephryx.in, a SOC analyst with a passion for penetration testing — public writeups, free tools and alert rules as proof of work before you ever get on a call.',
  path: '/about/',
});

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-32 pb-16 sm:px-8">
      <Reveal>
        <p className="font-mono text-[11px] tracking-[0.3em] text-red-blood">ABOUT</p>
        <h1 className="mt-3 font-mono text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Who does the testing
        </h1>
      </Reveal>

      <Reveal delay={60}>
        <div className="mt-10 space-y-6 text-[15px] leading-relaxed text-ink-dim">
          <p>
            {SITE.name} is run by the same person behind{' '}
            <a
              href={SITE.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-blood hover:underline"
            >
              zephryx.in
            </a>
            . I work as a SOC analyst, and penetration testing is my passion: it&apos;s what I like to do
            outside the job. The SOC shows me what attacks look like from the defender&apos;s side.
            The testing shows me how they get in. I publish how it is done:
            step-by-step writeups, free open-source tools, and the alert rules (Sigma) that come
            out of the research.
          </p>
          <p>
            That public work is the point. Most firms ask you to trust a sales page and a logo
            wall. Here, the actual method — how one stolen staff account in a Windows network gets
            chained up to full admin control, how an alert rule is tested before it ships — is
            published and reviewable before you ever get on a scoping call.
          </p>
          <p>
            There is no bench of junior analysts. The person who scopes the engagement on the
            call is the person who runs the testing and writes the report. That's a deliberate
            trade: it caps how many engagements run at once, and it means the report in your
            inbox was written by someone who was actually there for every finding in it.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <section className="mt-16">
          <h2 className="font-mono text-2xl font-bold tracking-tight text-ink">Where the work is public</h2>
          <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-3">
            {PUBLIC_WORK.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-surface p-6 transition-colors duration-300 hover:bg-elevated"
              >
                <h3 className="font-mono text-[15px] font-semibold text-ink">{item.title}</h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-ink-dim">{item.blurb}</p>
                {/* `block` + `break-words`, not `inline-flex`: an inline-flex
                    container sizes to its content and will not wrap, so a
                    hostname longer than the card silently overflows it and
                    pushes the page into horizontal scroll. These labels grew
                    when the research moved to its own domain. */}
                <span className="mt-4 block break-words font-mono text-[11px] text-red-blood">
                  {item.label} <span aria-hidden>↗</span>
                </span>
              </a>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-16">
          <h2 className="font-mono text-2xl font-bold tracking-tight text-ink">Verify the work</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-dim">
            No client logos here, on purpose. These are the profiles where the research, tooling and
            detection rules can be checked.
          </p>
          <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {SOCIALS.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-surface p-5 transition-colors duration-300 hover:bg-elevated"
              >
                <h3 className="font-mono text-[15px] font-semibold text-ink">
                  {s.label} <span aria-hidden>↗</span>
                </h3>
                <span className="mt-2 block break-words font-mono text-[11px] text-red-blood">{s.handle}</span>
              </a>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-16 panel clip-corner p-7">
          <h2 className="font-mono text-lg font-semibold text-ink">Reach out</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-dim">
            Questions about scope, timeline, or whether a service on this site is even the right
            fit —{' '}
            <a href={`mailto:${MAILBOX.address}`} className="font-mono text-red-blood hover:underline">
              {MAILBOX.address}
            </a>
            , or use the contact page.
          </p>
          <Cta className="mt-6" />
        </section>
      </Reveal>
    </div>
  );
}
