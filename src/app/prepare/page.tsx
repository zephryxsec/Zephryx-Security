import type { Metadata } from 'next';
import Link from 'next/link';
import CopyValue from '@/components/CopyValue';
import Cta from '@/components/Cta';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { buildMetadata } from '@/lib/metadata';
import { CHECKLIST_TEXT, CHOICES, EXTRA, NOT_NEEDED, STEPS } from '@/lib/prepare';
import { MODE } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'How to prepare for a pentest',
  description:
    'Six things to get ready before a penetration test, in plain words: written permission, a clear list, a test copy, test accounts, a backup and one contact person.',
  path: '/prepare/',
});

export default function Prepare() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-32 pb-16 sm:px-8">
      <Reveal>
        <p className="font-mono text-[11px] tracking-[0.3em] text-red-blood">BEFORE THE TEST</p>
        <h1 className="mt-3 font-mono text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          How to prepare for a pentest
        </h1>
        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ink-dim">
          A pentest (penetration test) is a planned attack on your own system, done with your
          permission, to find the holes before someone else does. Six things make it go smoothly.
          They apply whoever you hire.
        </p>
      </Reveal>

      <section className="mt-16">
        <Reveal>
          <SectionHeading index="01 / GET READY" title="Six things to get ready">
            <p className="mt-4 flex min-h-8 items-center gap-3 text-sm text-ink-dim">
              Checklist for your team <CopyValue value={CHECKLIST_TEXT} label="the checklist" />
            </p>
          </SectionHeading>
        </Reveal>
        <ol className="space-y-px border border-line bg-line">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 40}>
                <div className="flex flex-col gap-2 bg-surface p-6 sm:flex-row sm:gap-6 sm:p-7">
                  <span className="font-mono text-2xl font-bold text-red-blood sm:w-10" aria-hidden>
                    {i + 1}
                  </span>
                  <div className="max-w-2xl">
                    <h3 className="font-mono text-lg font-semibold text-ink">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-dim">{s.body}</p>
                    <p className="mt-3 text-sm leading-relaxed text-ink">
                      <span className="font-semibold">Why:</span> {s.why}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-20">
        <Reveal>
          <SectionHeading index="02 / DECIDE" title="Two choices to make early" />
          <div className="grid gap-10 sm:grid-cols-2">
            {CHOICES.map((c) => (
              <div key={c.title}>
                <h3 className="font-mono text-[15px] font-semibold leading-snug text-ink">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-dim">{c.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mt-20">
        <Reveal>
          <SectionHeading index="03 / BY SERVICE" title="What each test needs on top" />
          <ul className="space-y-px border border-line bg-line">
            {EXTRA.map(({ service, needs }) => (
              <li key={service.id} className="grid gap-x-6 gap-y-1 bg-surface p-5 sm:grid-cols-[15rem_1fr] sm:items-baseline">
                <Link href={`/services/${service.id}/`} className="font-mono text-[15px] leading-snug text-red-blood hover:underline">
                  {service.title}
                </Link>
                <p className="text-sm leading-relaxed text-ink-dim">{needs}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="mt-20">
        <Reveal>
          <SectionHeading index="04 / SKIP" title="What you do not need" />
          <ul className="max-w-2xl list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink-dim marker:text-red-blood">
            {NOT_NEEDED.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      <Reveal>
        <section className="panel clip-corner mt-20 p-8">
          <h2 className="font-mono text-xl font-semibold text-ink">Not sure about one of these?</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-dim">
            You do not have to have it all ready before we talk. We go through this list on the scoping
            call. {MODE.closingText}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Cta />
            <Link href="/process/" className="font-mono text-sm text-red-blood hover:underline">
              See how an engagement runs <span aria-hidden>→</span>
            </Link>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
