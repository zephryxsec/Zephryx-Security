import type { Metadata } from 'next';
import Link from 'next/link';
import CopyValue from '@/components/CopyValue';
import { End, Hero, List, Row, Steps } from '@/components/Page';
import { COVERAGE, FINDINGS, LIMITS, LINKS, METHOD, SUMMARY, TOTALS, type Result } from '@/lib/detection-review';
import { buildMetadata } from '@/lib/metadata';
import { getService, MODE } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Sample detection review',
  description:
    'Seven real alert rules, replayed on real attack recordings. Four missed their own attack. See what was wrong, the proof, the fix, and what the rules still miss.',
  path: '/sample-detection-review/',
});

const SERVICE = getService('purple-team-detection-engineering')!;

const TONE: Record<Result, string> = { Caught: 'is-green', Partly: 'is-amber', Missed: 'is-red' };

/** The colour is in the square; the word stays on ink so both themes can read it. */
function ResultLabel({ value }: { value: Result }) {
  return (
    <span className={`sv-tag ${TONE[value]}`}>
      <i />
      {value}
    </span>
  );
}

function Ext({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="pg-in">
      {children}
    </a>
  );
}

export default function SampleDetectionReview() {
  return (
    <>
      <Hero title="What a detection review looks like" service={SERVICE.id}>
        <p className="pg-lede">
          An alert rule can look finished and still never fire. A detection review finds those rules, proves it, and
          fixes them. This one is short and real.
        </p>
      </Hero>

      <div role="note" className="sv-notice">
        <strong>Real rules, no client.</strong>
        <p>
          The rules are my own: <Ext href={LINKS.pack}>KillChainSigma</Ext>, a free pack of seven Sigma rules. Sigma is a
          common format for alert rules that works with many log systems. The mistakes below are ones I made and then
          fixed. On a paid review I also run the attacks in your environment. Here I used public recordings instead.
        </p>
      </div>

      <nav aria-label="On this page" className="sv-jump">
        {[
          ['#summary', 'Summary'],
          ['#coverage', 'Coverage'],
          ['#findings', 'Findings'],
          ['#method', 'Method and limits'],
        ].map(([href, label]) => (
          <Link key={href} href={href} className="pg-in">
            {label}
          </Link>
        ))}
      </nav>

      <Row id="summary" title="Summary for leadership">
        {SUMMARY.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <dl className="sv-figs">
          {TOTALS.map((t) => (
            <div key={t.label}>
              <dt>{t.label}</dt>
              <dd>{t.n}</dd>
            </div>
          ))}
        </dl>
      </Row>

      <Row
        id="coverage"
        title="What the rules catch"
        sub="One row for each attack, with its number in MITRE ATT&CK, the standard catalogue of attacker techniques."
      >
        <ul className="space-y-8">
          {COVERAGE.map((r) => (
            <li key={r.id}>
              <h3>{r.technique}</h3>
              <p className="sv-line mt-2">
                {r.id}
                <span>
                  Before <ResultLabel value={r.before} />
                </span>
                <span>
                  After <ResultLabel value={r.after} />
                </span>
              </p>
              <p className="mt-2">{r.note}</p>
            </li>
          ))}
        </ul>
      </Row>

      <Row
        id="findings"
        title="What was wrong"
        sub="Each finding has the same parts: what is wrong, the proof, the fix, and what is still open."
      >
        {FINDINGS.map((f) => (
          <article key={f.id} id={f.id} className="sv-finding">
            <p className="sv-line">{f.id}</p>
            <h3>{f.title}</h3>
            {f.wrong.map((p) => (
              <p key={p} className="mt-3">
                {p}
              </p>
            ))}

            <h4>The old rule</h4>
            <pre className="pg-out">{f.before}</pre>

            <h4>The proof</h4>
            <p className="mb-4">{f.evidenceNote}</p>
            <pre className="pg-out">{f.evidence}</pre>

            <h4 className="flex flex-wrap items-center justify-between gap-4">
              The fix <CopyValue value={f.after} label={`the fixed part of ${f.id}`} />
            </h4>
            <p className="mb-4">{f.fix}</p>
            <pre className="pg-out">{f.after}</pre>

            <h4>Still open</h4>
            <p>{f.open}</p>
          </article>
        ))}
        <p className="mt-12">
          The boxes show only the part of each rule that changed. The full rules are in{' '}
          <Ext href={LINKS.pack}>KillChainSigma on GitHub</Ext>.
        </p>
      </Row>

      <Row id="method" title="How I checked, and what that cannot show">
        <Steps items={METHOD} />
        <h3 className="mt-12 mb-4">Limits</h3>
        <List items={LIMITS} out />
        <p className="mt-6">
          You can check this yourself. The recordings are in <Ext href={LINKS.recordings}>EVTX-ATTACK-SAMPLES</Ext> and{' '}
          <Ext href={LINKS.recordings2}>EVTX-to-MITRE-Attack</Ext>, which open in the Windows Event Viewer, and in{' '}
          <Ext href={LINKS.recordings3}>OTRF Security-Datasets</Ext>, which are JSON text files. The normal logs
          are in <Ext href={LINKS.normal}>evtx-baseline</Ext>. The rules I compared with are in{' '}
          <Ext href={LINKS.sigmahq}>SigmaHQ</Ext>.
        </p>
      </Row>

      <End title="Do your rules fire?">
        <p>
          {SERVICE.tagline}{' '}
          <Link href={`/services/${SERVICE.id}/`} className="pg-in">
            About the {SERVICE.title.toLowerCase()}
          </Link>
        </p>
        <p>{MODE.closingText}</p>
      </End>
    </>
  );
}
