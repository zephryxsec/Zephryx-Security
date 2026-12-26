import type { Metadata } from 'next';
import Link from 'next/link';
import { End, Hero, List, Row, Steps } from '@/components/Page';
import { EXTRA_RULES, PROCESS, RULES } from '@/lib/site';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Process',
  description:
    'How a Zephryx Security engagement runs, from scoping call to retest — rules of engagement, testing windows, reporting, and what happens if something critical turns up mid-engagement.',
  path: '/process/',
});

export default function Process() {
  return (
    <>
      <Hero title="How an engagement runs">
        <p className="pg-lede">
          The same five steps every time, whichever service you pick. None of them gets skipped. What we talk about on
          the call is what gets tested.
        </p>
      </Hero>

      <Row
        title="Five steps"
        sub={
          <p>
            <Link href="/prepare/" className="pg-in">
              What to get ready before the test
            </Link>
          </p>
        }
      >
        <Steps items={PROCESS} />
      </Row>

      <Row title="Rules I hold myself to">
        <div className="pg-two mb-9">
          {RULES.map((rule) => (
            <div key={rule.title}>
              <h3>{rule.title}</h3>
              <p>{rule.body}</p>
            </div>
          ))}
        </div>
        <List items={EXTRA_RULES} />
      </Row>

      <End title="Have a deadline driving this?">
        <p>
          An audit date, a funding round, a customer&apos;s security questionnaire: say so on the scoping call and it
          starts from your timeline, not a generic one.
        </p>
      </End>
    </>
  );
}
