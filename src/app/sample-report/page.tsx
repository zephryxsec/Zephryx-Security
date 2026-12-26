import type { Metadata } from 'next';
import Link from 'next/link';
import { End, Facts, Hero, List, Row, Steps } from '@/components/Page';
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
import { ENGAGEMENT, MODE } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Sample report',
  description:
    'What a Zephryx Security report looks like: a leadership summary, every finding with evidence, steps to reproduce, a specific fix and a detection note, and the retest result. A fictional application, not a client.',
  path: '/sample-report/',
});

const TONE: Record<Severity, string> = { Critical: 'is-red', High: 'is-amber', Medium: '', Low: '' };

/** The colour is in the square; the word stays on ink so both themes can read it. */
function SeverityBadge({ level }: { level: Severity }) {
  return (
    <span className={`sv-tag ${TONE[level]}`}>
      <i />
      {level}
    </span>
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
    <>
      <Hero title="What the report looks like">
        <p className="pg-lede">
          Every engagement ends with a written report and a live call with your team. This is the same structure, filled
          in for a made-up application, so you can judge the writing, the evidence and the fixes before you talk to me.
        </p>
      </Hero>

      <div role="note" className="sv-notice">
        <strong>Illustrative sample: fictional company, fictional application, fictional findings.</strong>
        <p>
          Written to show the format. It is not from a client engagement, and real reports are confidential. The
          hostnames use reserved example domains.
        </p>
      </div>

      <nav aria-label="On this page" className="sv-jump">
        {[
          ['#summary', 'Summary'],
          ['#scope', 'Scope and method'],
          ['#findings', 'Findings'],
          ['#retest', 'Retest'],
          ['#rubric', 'How severity is rated'],
        ].map(([href, label]) => (
          <Link key={href} href={href} className="pg-in">
            {label}
          </Link>
        ))}
      </nav>

      <Row title="Report details">
        <Facts rows={meta} />
      </Row>

      <Row id="summary" title="Summary for leadership" sub="One page, in plain language. This is the part your leadership reads.">
        {SUMMARY_PLAIN.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <dl className="sv-figs">
          {(['Critical', 'High', 'Medium', 'Low'] as const).map((level) => (
            <div key={level}>
              <dt>
                <SeverityBadge level={level} />
              </dt>
              <dd>{counts(level)}</dd>
            </div>
          ))}
        </dl>
        <div className="pg-two">
          <div>
            <h3 className="mb-4">Fix these first</h3>
            <ol className="sv-steps text-[17px] leading-relaxed text-ink-dim">
              {FIX_FIRST.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="mb-4">What already held up</h3>
            <List items={WENT_WELL} out />
          </div>
        </div>
      </Row>

      <Row id="scope" title="Scope and method" sub="What was tested, what was not, and how.">
        <div className="pg-two mb-12">
          <div>
            <h3 className="mb-4">In scope</h3>
            <List items={SCOPE_IN} />
          </div>
          <div>
            <h3 className="mb-4">Out of scope</h3>
            <List items={SCOPE_OUT} out />
          </div>
        </div>
        <Steps items={METHOD_STEPS} />
      </Row>

      <Row
        id="findings"
        title="Findings"
        sub="Each finding has the same parts: where it is, what happens, how to reproduce it, the evidence, the impact, a specific fix, and what to watch for in your logs."
      >
        <table className="pg-table">
          <caption className="sr-only">Findings at a glance</caption>
          <thead>
            <tr>
              <th scope="col">Finding</th>
              <th scope="col">CVSS 3.1</th>
              <th scope="col">Severity</th>
            </tr>
          </thead>
          <tbody>
            {FINDINGS.map((f) => (
              <tr key={f.id}>
                <th scope="row" style={{ width: '58%' }}>
                  <Link href={`#${f.id}`} className="pg-in">
                    {f.id}
                  </Link>
                  <span className="mt-1 block font-normal text-ink-dim">{f.title}</span>
                </th>
                <td>{f.cvss.score.toFixed(1)}</td>
                <td>
                  <SeverityBadge level={f.severity} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-16">
          {FINDINGS.map((f) => (
            <article key={f.id} id={f.id} className="sv-finding">
              <p className="sv-line">
                {f.id}
                <SeverityBadge level={f.severity} />
                CVSS {f.cvss.score.toFixed(1)}
              </p>
              <h3>{f.title}</h3>
              <p className="sv-note mt-2">{f.classification}</p>
              <Facts
                rows={[
                  { label: 'Where', value: f.where, mono: true },
                  { label: 'CVSS vector', value: f.cvss.vector, mono: true },
                  { label: 'What happens', value: f.whatHappens },
                  {
                    label: 'Steps to reproduce',
                    value: (
                      <ol className="sv-steps">
                        {f.steps.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ol>
                    ),
                  },
                  // Wraps instead of scrolling sideways, so nothing needs a scroll-drag to read.
                  { label: 'Evidence', value: <pre className="pg-out">{f.evidence}</pre> },
                  { label: 'Impact', value: f.impact },
                  { label: 'Fix', value: <List items={f.fix} /> },
                  { label: 'Detection', value: f.detection },
                  {
                    label: 'Retest',
                    value: (
                      <>
                        <strong className="font-semibold">{f.retest.status}.</strong> {f.retest.note}
                      </>
                    ),
                  },
                ]}
              />
            </article>
          ))}
        </div>
      </Row>

      <Row id="retest" title="Retest">
        <p>
          After the fixes ship, I retest the critical and high findings once, within {ENGAGEMENT.retestWindowDays} days
          of the report, and update the report with the result. Above, two of the three were closed, and one turned out
          to be only partly fixed because the same flaw existed on a second route.
        </p>
        <p>
          Further retests, and retests of medium and low findings, are quoted separately. See{' '}
          <Link href="/pricing/" className="pg-in">
            pricing
          </Link>{' '}
          for what is included.
        </p>
      </Row>

      <Row
        id="rubric"
        title="How severity is rated"
        sub="Every finding is scored with CVSS v3.1, and the severity label is the band the base score falls in. The vector is shown with each finding so you can check the score."
      >
        <Facts
          rows={SEVERITY_RUBRIC.map((r) => ({
            label: r.level,
            value: (
              <>
                <p className="sv-line">
                  <SeverityBadge level={r.level} />
                  {r.range}
                  <span>{r.target}</span>
                </p>
                <p className="mt-2">{r.meaning}</p>
              </>
            ),
          }))}
        />
      </Row>

      <End title="Want to see how a report would read for your application?">
        <p>{MODE.closingText}</p>
      </End>
    </>
  );
}
