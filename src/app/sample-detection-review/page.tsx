import type { Metadata } from 'next';
import Link from 'next/link';
import CopyValue from '@/components/CopyValue';
import Cta from '@/components/Cta';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { COVERAGE, FINDINGS, LIMITS, LINKS, METHOD, SUMMARY, TOTALS, type Result } from '@/lib/detection-review';
import { buildMetadata } from '@/lib/metadata';
import { getService, MODE } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Sample detection review',
  description:
    'Seven real alert rules, replayed on real attack recordings. Three were broken. See what was wrong, the proof, the fix, and what the rules still miss.',
  path: '/sample-detection-review/',
});

const SERVICE = getService('purple-team-detection-engineering')!;

const DOT: Record<Result, string> = {
  Caught: 'bg-signal',
  Partly: 'bg-warn',
  Missed: 'bg-red-blood',
};

/** Colour lives in the dot only; the label stays `text-ink` so it reads in both themes. */
function ResultLabel({ value }: { value: Result }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap font-mono text-[13px] text-ink">
      <span className={`h-2 w-2 rounded-full ${DOT[value]}`} aria-hidden />
      {value}
    </span>
  );
}

function Block({ children }: { children: string }) {
  return (
    <pre className="whitespace-pre-wrap break-words border border-line bg-abyss p-4 font-mono text-[12.5px] leading-relaxed text-ink">
      {children}
    </pre>
  );
}

function Ext({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-red-blood underline underline-offset-4">
      {children}
    </a>
  );
}

export default function SampleDetectionReview() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-32 pb-16 sm:px-8">
      <Reveal>
        <p className="font-mono text-[11px] tracking-[0.3em] text-red-blood">SAMPLE DETECTION REVIEW</p>
        <h1 className="mt-3 font-mono text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          What a detection review looks like
        </h1>
        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ink-dim">
          An alert rule can look finished and still never fire. A detection review finds those rules,
          proves it, and fixes them. This one is short and real.
        </p>
      </Reveal>

      <Reveal delay={60}>
        <div role="note" className="panel mt-8 border-l-2 border-l-warn p-5">
          <p className="font-mono text-[13px] font-semibold text-ink">Real rules, no client.</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-dim">
            The rules are my own: <Ext href={LINKS.pack}>KillChainSigma</Ext>, a free pack of seven
            Sigma rules. Sigma is a common format for alert rules that works with many log systems.
            The mistakes below are ones I made and then fixed. On a paid review I also run the attacks
            in your environment. Here I used public recordings instead.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <nav aria-label="On this page" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px]">
          {[
            ['#summary', 'Summary'],
            ['#coverage', 'Coverage'],
            ['#findings', 'Findings'],
            ['#method', 'Method and limits'],
          ].map(([href, label]) => (
            <a key={href} href={href} className="text-red-blood hover:underline">
              {label}
            </a>
          ))}
        </nav>
      </Reveal>

      {/* ----------------------------------------------------------- summary */}
      <section id="summary" className="mt-20 scroll-mt-24">
        <Reveal>
          <SectionHeading index="01 / SUMMARY" title="Summary for leadership" />
          <div className="space-y-4 text-[15px] leading-relaxed text-ink-dim">
            {SUMMARY.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
            {TOTALS.map((t) => (
              <div key={t.label} className="flex flex-col-reverse justify-end bg-surface p-5">
                <dt className="mt-1 text-sm text-ink-dim">{t.label}</dt>
                <dd className="font-mono text-3xl font-bold text-ink">{t.n}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* ---------------------------------------------------------- coverage */}
      <section id="coverage" className="mt-20 scroll-mt-24">
        <Reveal>
          <SectionHeading
            index="02 / COVERAGE"
            title="What the rules catch"
            sub="One row for each attack, with its number in MITRE ATT&CK, the standard catalogue of attacker techniques."
          />
          <ul className="space-y-px border border-line bg-line">
            {COVERAGE.map((r) => (
              <li key={r.id} className="grid gap-x-6 gap-y-3 bg-surface p-5 sm:grid-cols-[13rem_1fr]">
                <div>
                  <p className="font-mono text-[15px] font-semibold leading-snug text-ink">{r.technique}</p>
                  <p className="mt-1 font-mono text-xs text-ink-dim">{r.id}</p>
                </div>
                <div>
                  <p className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-ink-dim">
                    <span className="inline-flex items-center gap-2">
                      Before <ResultLabel value={r.before} />
                    </span>
                    <span className="inline-flex items-center gap-2">
                      After <ResultLabel value={r.after} />
                    </span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-dim">{r.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* ---------------------------------------------------------- findings */}
      <section id="findings" className="mt-20 scroll-mt-24">
        <Reveal>
          <SectionHeading
            index="03 / FINDINGS"
            title="What was wrong"
            sub="Each finding has the same parts: what is wrong, the proof, the fix, and what is still open."
          />
        </Reveal>
        <div className="space-y-16">
          {FINDINGS.map((f) => (
            <Reveal key={f.id}>
              <article id={f.id} className="scroll-mt-24">
                <p className="font-mono text-sm text-ink-dim">{f.id}</p>
                <h3 className="mt-2 font-mono text-xl font-semibold leading-snug text-ink">{f.title}</h3>
                <div className="mt-4 max-w-2xl space-y-3 text-[15px] leading-relaxed text-ink-dim">
                  {f.wrong.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <h4 className="mt-6 mb-2 text-sm font-semibold text-ink">The old rule</h4>
                <Block>{f.before}</Block>

                <h4 className="mt-6 mb-2 text-sm font-semibold text-ink">The proof</h4>
                <p className="mb-3 max-w-2xl text-sm leading-relaxed text-ink-dim">{f.evidenceNote}</p>
                <Block>{f.evidence}</Block>

                <div className="mt-6 mb-2 flex items-center justify-between gap-4">
                  <h4 className="text-sm font-semibold text-ink">The fix</h4>
                  <CopyValue value={f.after} label={`the fixed part of ${f.id}`} />
                </div>
                <p className="mb-3 max-w-2xl text-sm leading-relaxed text-ink-dim">{f.fix}</p>
                <Block>{f.after}</Block>

                <h4 className="mt-6 mb-2 text-sm font-semibold text-ink">Still open</h4>
                <p className="max-w-2xl text-sm leading-relaxed text-ink-dim">{f.open}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-12 max-w-2xl text-sm leading-relaxed text-ink-dim">
            The boxes show only the part of each rule that changed. The full rules are in{' '}
            <Ext href={LINKS.pack}>KillChainSigma on GitHub</Ext>.
          </p>
        </Reveal>
      </section>

      {/* ------------------------------------------------------------ method */}
      <section id="method" className="mt-20 scroll-mt-24">
        <Reveal>
          <SectionHeading index="04 / METHOD" title="How I checked, and what that cannot show" />
          <ol className="space-y-px border border-line bg-line">
            {METHOD.map((m, i) => (
              <li key={m.title} className="flex flex-col gap-1 bg-surface p-5 sm:flex-row sm:items-baseline sm:gap-6">
                <span className="font-mono text-lg font-bold text-red-blood sm:w-10" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-mono text-[15px] font-semibold text-ink">{m.title}</h3>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink-dim">{m.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <h3 className="mt-10 font-mono text-[15px] font-semibold text-ink">Limits</h3>
          <ul className="mt-3 max-w-2xl list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-ink-dim marker:text-red-blood">
            {LIMITS.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink-dim">
            You can check this yourself. The recordings are in{' '}
            <Ext href={LINKS.recordings}>EVTX-ATTACK-SAMPLES</Ext> and{' '}
            <Ext href={LINKS.recordings2}>EVTX-to-MITRE-Attack</Ext>, and open in the Windows Event
            Viewer. The normal logs are in <Ext href={LINKS.normal}>evtx-baseline</Ext>. The rules I
            compared with are in <Ext href={LINKS.sigmahq}>SigmaHQ</Ext>.
          </p>
        </Reveal>
      </section>

      {/* --------------------------------------------------------------- CTA */}
      <Reveal>
        <section className="panel clip-corner mt-24 p-8">
          <h2 className="font-mono text-xl font-semibold text-ink">Do your rules fire?</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-dim">{SERVICE.tagline}</p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-dim">{MODE.closingText}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Cta />
            <Link href={`/services/${SERVICE.id}/`} className="font-mono text-sm text-red-blood hover:underline">
              About the {SERVICE.title.toLowerCase()} <span aria-hidden>→</span>
            </Link>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
