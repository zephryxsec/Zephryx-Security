import type { Metadata } from 'next';
import Link from 'next/link';
import Cta from '@/components/Cta';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { buildMetadata } from '@/lib/metadata';
import {
  FINDINGS,
  FIX_FIRST,
  METHOD_STEPS,
  SAMPLE_META,
  SCOPE_IN,
  SCOPE_OUT,
  SEVERITY_RUBRIC,
  SUMMARY_PLAIN,
  WENT_WELL,
  type Severity,
} from '@/lib/sample-report';
import { ENGAGEMENT, MAILBOX, MODE } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Sample report',
  description:
    'What a Zephryx Security report looks like: a leadership summary, every finding with evidence, steps to reproduce, a specific fix and a detection note, and the retest result. A fictional application, not a client.',
  path: '/sample-report/',
});

const DOT: Record<Severity, string> = {
  Critical: 'bg-red-blood',
  High: 'bg-warn',
  Medium: 'bg-ink-dim',
  Low: 'bg-ink-faint',
};

/** Colour lives in the dot only; the label stays `text-ink` so it reads in both themes. */
function SeverityBadge({ level }: { level: Severity }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap border border-line px-2.5 py-0.5 font-mono text-xs font-semibold text-ink">
      <span className={`h-2 w-2 rounded-full ${DOT[level]}`} aria-hidden />
      {level}
    </span>
  );
}

function Block({ children }: { children: string }) {
  // Wraps instead of scrolling sideways, so nothing needs a scroll-drag to read.
  return (
    <pre className="whitespace-pre-wrap break-words border border-line bg-abyss p-4 font-mono text-[12.5px] leading-relaxed text-ink">
      {children}
    </pre>
  );
}

const counts = (level: Severity) => FINDINGS.filter((f) => f.severity === level).length;

export default function SampleReport() {
  const meta = [
    { label: 'Report', value: `${SAMPLE_META.title}, ${SAMPLE_META.plan}` },
    { label: 'Client', value: SAMPLE_META.client },
    { label: 'Application', value: SAMPLE_META.application },
    { label: 'Environment', value: SAMPLE_META.environment },
    { label: 'Roles tested', value: SAMPLE_META.roles },
    { label: 'Coverage', value: SAMPLE_META.coverage },
    { label: 'Testing window', value: SAMPLE_META.window },
    { label: 'Tester and author', value: SAMPLE_META.author },
    { label: 'Reference', value: SAMPLE_META.reference },
  ];

  return (
    <div className="mx-auto max-w-4xl px-5 pt-32 pb-16 sm:px-8">
      <Reveal>
        <p className="font-mono text-[11px] tracking-[0.3em] text-red-blood/70">SAMPLE REPORT</p>
        <h1 className="mt-3 font-mono text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          What the report looks like
        </h1>
        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ink-dim">
          Every engagement ends with a written report and a live call with your team. This is the
          same structure, filled in for a made-up application, so you can judge the writing, the
          evidence and the fixes before you talk to me.
        </p>
      </Reveal>

      <Reveal delay={60}>
        <div role="note" className="panel mt-8 border-l-2 border-l-warn p-5">
          <p className="font-mono text-[13px] font-semibold text-ink">
            Illustrative sample: fictional company, fictional application, fictional findings.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink-dim">
            Written to show the format. It is not from a client engagement, and real reports are
            confidential. The hostnames use reserved example domains.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <nav aria-label="On this page" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px]">
          {[
            ['#summary', 'Summary'],
            ['#scope', 'Scope and method'],
            ['#findings', 'Findings'],
            ['#retest', 'Retest'],
            ['#rubric', 'How severity is rated'],
          ].map(([href, label]) => (
            <a key={href} href={href} className="text-red-blood hover:underline">
              {label}
            </a>
          ))}
        </nav>
      </Reveal>

      {/* ------------------------------------------------------------- cover */}
      <Reveal>
        <section className="panel clip-corner mt-10 p-6 sm:p-7" aria-label="Report details">
          <dl>
            {meta.map((r, i) => (
              <div
                key={r.label}
                className={`grid gap-x-4 gap-y-1 py-3 text-sm sm:grid-cols-[10rem_1fr] ${i ? 'border-t border-line' : ''}`}
              >
                <dt className="text-ink-dim">{r.label}</dt>
                <dd className="text-ink">{r.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </Reveal>

      {/* ----------------------------------------------------------- summary */}
      <section id="summary" className="mt-20 scroll-mt-24">
        <Reveal>
          <SectionHeading index="01 / SUMMARY" title="Summary for leadership" sub="One page, in plain language. This is the part your leadership reads." />
        </Reveal>

        <Reveal>
          <div className="space-y-4 text-[15px] leading-relaxed text-ink-dim">
            {SUMMARY_PLAIN.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-4">
            {(['Critical', 'High', 'Medium', 'Low'] as const).map((level) => (
              <div key={level} className="bg-surface p-5">
                <SeverityBadge level={level} />
                <div className="mt-3 font-mono text-3xl font-bold text-ink">{counts(level)}</div>
                <div className="text-sm text-ink-dim">{counts(level) === 1 ? 'finding' : 'findings'}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-[15px] font-semibold text-ink">Fix these first</h3>
              <ol className="mt-3 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-ink-dim marker:font-mono marker:text-red-blood">
                {FIX_FIRST.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="font-mono text-[15px] font-semibold text-ink">What already held up</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-dim">
                {WENT_WELL.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <span className="mt-0.5 font-mono text-signal" aria-hidden>
                      ✓
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ------------------------------------------------------------- scope */}
      <section id="scope" className="mt-20 scroll-mt-24">
        <Reveal>
          <SectionHeading index="02 / SCOPE" title="Scope and method" sub="What was tested, what was not, and how." />
        </Reveal>

        <Reveal>
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-[15px] font-semibold text-ink">In scope</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-dim">
                {SCOPE_IN.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <span className="mt-0.5 font-mono text-signal" aria-hidden>
                      +
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-[15px] font-semibold text-ink">Out of scope</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-dim">
                {SCOPE_OUT.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <span className="mt-0.5 font-mono text-ink-dim" aria-hidden>
                      –
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 space-y-px border border-line bg-line">
            {METHOD_STEPS.map((s, i) => (
              <div key={s.title} className="flex flex-col gap-1 bg-surface p-5 sm:flex-row sm:items-baseline sm:gap-6">
                <span className="font-mono text-lg font-bold text-red-blood sm:w-10">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-mono text-[15px] font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink-dim">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ---------------------------------------------------------- findings */}
      <section id="findings" className="mt-20 scroll-mt-24">
        <Reveal>
          <SectionHeading
            index="03 / FINDINGS"
            title="Findings"
            sub="Each finding has the same parts: where it is, what happens, how to reproduce it, the evidence, the impact, a specific fix, and what to watch for in your logs."
          />
        </Reveal>

        <Reveal>
          <div className="overflow-hidden border border-line">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Findings at a glance</caption>
              <thead className="bg-elevated font-mono text-xs text-ink-dim">
                <tr>
                  <th scope="col" className="px-2 py-3 font-medium sm:px-4">ID</th>
                  <th scope="col" className="px-2 py-3 font-medium sm:px-4">Finding</th>
                  <th scope="col" className="px-2 py-3 font-medium sm:px-4">CVSS 3.1</th>
                  <th scope="col" className="px-2 py-3 font-medium sm:px-4">Severity</th>
                </tr>
              </thead>
              <tbody>
                {FINDINGS.map((f) => (
                  <tr key={f.id} className="border-t border-line bg-surface">
                    <td className="whitespace-nowrap px-2 py-3 font-mono text-ink-dim sm:px-4">
                      <a href={`#${f.id}`} className="text-red-blood hover:underline">{f.id}</a>
                    </td>
                    <td className="px-2 py-3 text-ink sm:px-4">{f.title}</td>
                    <td className="px-2 py-3 font-mono text-ink sm:px-4">{f.cvss.score.toFixed(1)}</td>
                    <td className="px-2 py-3 sm:px-4"><SeverityBadge level={f.severity} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <div className="mt-12 space-y-14">
          {FINDINGS.map((f) => (
            <Reveal key={f.id}>
              <article id={f.id} className="scroll-mt-24">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-sm text-ink-dim">{f.id}</span>
                  <SeverityBadge level={f.severity} />
                  <span className="font-mono text-sm text-ink">CVSS {f.cvss.score.toFixed(1)}</span>
                </div>
                <h3 className="mt-3 font-mono text-xl font-semibold leading-snug text-ink">{f.title}</h3>
                <p className="mt-2 font-mono text-xs leading-relaxed text-ink-dim">{f.classification}</p>

                <dl className="mt-6">
                  <div className="grid gap-x-4 gap-y-1 border-t border-line py-3 text-sm sm:grid-cols-[8rem_1fr]">
                    <dt className="text-ink-dim">Where</dt>
                    <dd className="break-words font-mono text-ink">{f.where}</dd>
                  </div>
                  <div className="grid gap-x-4 gap-y-1 border-t border-line py-3 text-sm sm:grid-cols-[8rem_1fr]">
                    <dt className="text-ink-dim">CVSS 3.1 vector</dt>
                    <dd className="break-all font-mono text-[12.5px] text-ink">{f.cvss.vector}</dd>
                  </div>
                  <div className="grid gap-x-4 gap-y-1 border-t border-line py-3 text-sm sm:grid-cols-[8rem_1fr]">
                    <dt className="text-ink-dim">What happens</dt>
                    <dd className="leading-relaxed text-ink">{f.whatHappens}</dd>
                  </div>
                  <div className="grid gap-x-4 gap-y-1 border-t border-line py-3 text-sm sm:grid-cols-[8rem_1fr]">
                    <dt className="text-ink-dim">Steps to reproduce</dt>
                    <dd>
                      <ol className="list-decimal space-y-1.5 pl-5 leading-relaxed text-ink marker:font-mono marker:text-ink-dim">
                        {f.steps.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ol>
                    </dd>
                  </div>
                  <div className="grid gap-x-4 gap-y-2 border-t border-line py-3 text-sm sm:grid-cols-[8rem_1fr]">
                    <dt className="text-ink-dim">Evidence</dt>
                    <dd>
                      <Block>{f.evidence}</Block>
                    </dd>
                  </div>
                  <div className="grid gap-x-4 gap-y-1 border-t border-line py-3 text-sm sm:grid-cols-[8rem_1fr]">
                    <dt className="text-ink-dim">Impact</dt>
                    <dd className="leading-relaxed text-ink">{f.impact}</dd>
                  </div>
                  <div className="grid gap-x-4 gap-y-1 border-t border-line py-3 text-sm sm:grid-cols-[8rem_1fr]">
                    <dt className="text-ink-dim">Fix</dt>
                    <dd>
                      <ul className="space-y-1.5 leading-relaxed text-ink">
                        {f.fix.map((x) => (
                          <li key={x} className="flex gap-2.5">
                            <span className="mt-0.5 font-mono text-red-blood" aria-hidden>
                              +
                            </span>
                            {x}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div className="grid gap-x-4 gap-y-1 border-t border-line py-3 text-sm sm:grid-cols-[8rem_1fr]">
                    <dt className="text-ink-dim">Detection</dt>
                    <dd className="leading-relaxed text-ink">{f.detection}</dd>
                  </div>
                  <div className="grid gap-x-4 gap-y-1 border-y border-line py-3 text-sm sm:grid-cols-[8rem_1fr]">
                    <dt className="text-ink-dim">Retest</dt>
                    <dd className="leading-relaxed text-ink">
                      <span className="font-mono font-semibold">{f.retest.status}.</span> {f.retest.note}
                    </dd>
                  </div>
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------ retest */}
      <section id="retest" className="mt-20 scroll-mt-24">
        <Reveal>
          <SectionHeading index="04 / RETEST" title="Retest" />
          <div className="max-w-2xl space-y-4 text-[15px] leading-relaxed text-ink-dim">
            <p>
              After the fixes ship, I retest the critical and high findings once, within{' '}
              {ENGAGEMENT.retestWindowDays} days of the report, and update the report with the
              result. Above, two of the three were closed, and one turned out to be only partly
              fixed because the same flaw existed on a second route.
            </p>
            <p>
              Further retests, and retests of medium and low findings, are quoted separately. See{' '}
              <Link href="/pricing/" className="text-red-blood hover:underline">
                pricing
              </Link>{' '}
              for what is included.
            </p>
          </div>
        </Reveal>
      </section>

      {/* ------------------------------------------------------------ rubric */}
      <section id="rubric" className="mt-20 scroll-mt-24">
        <Reveal>
          <SectionHeading
            index="05 / SEVERITY"
            title="How severity is rated"
            sub="Every finding is scored with CVSS v3.1, and the severity label is the band the base score falls in. The vector is shown with each finding so you can check the score."
          />
          <div className="space-y-px border border-line bg-line">
            {SEVERITY_RUBRIC.map((r) => (
              <div key={r.level} className="grid gap-x-6 gap-y-2 bg-surface p-5 sm:grid-cols-[8rem_7rem_1fr_11rem] sm:items-baseline">
                <div><SeverityBadge level={r.level} /></div>
                <p className="font-mono text-xs text-ink">{r.range}</p>
                <p className="text-sm leading-relaxed text-ink-dim">{r.meaning}</p>
                <p className="font-mono text-xs text-ink">{r.target}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* --------------------------------------------------------------- CTA */}
      <Reveal>
        <section className="panel clip-corner mt-24 flex flex-col items-start justify-between gap-6 border-line-hot bg-red-ash/10 p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="max-w-xl font-mono text-xl font-semibold text-ink">
              Want to see how a report would read for your application?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-dim">{MODE.closingText}</p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-3">
            <Cta />
            <span className="text-sm text-ink-dim">
              Or write to{' '}
              <a href={`mailto:${MAILBOX.address}`} className="font-mono text-red-blood hover:underline">
                {MAILBOX.address}
              </a>
            </span>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
