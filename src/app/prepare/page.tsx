import type { Metadata } from 'next';
import Link from 'next/link';
import CopyValue from '@/components/CopyValue';
import { End, Hero, List, Row, Steps } from '@/components/Page';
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
    <>
      <Hero title="How to prepare for a pentest">
        <p className="pg-lede">
          A pentest (penetration test) is a planned attack on your own system, done with your permission, to find the
          holes before someone else does. Six things make it go smoothly. They apply whoever you hire.
        </p>
      </Hero>

      <Row
        title="Six things to get ready"
        sub={
          <div className="mt-3 flex min-h-8 flex-wrap items-center gap-3 text-[15.5px] text-ink-dim">
            Checklist for your team <CopyValue value={CHECKLIST_TEXT} label="the checklist" />
          </div>
        }
      >
        <Steps
          items={STEPS.map((s) => ({
            title: s.title,
            body: (
              <>
                <p>{s.body}</p>
                <p>
                  <strong className="font-semibold text-ink">Why:</strong> {s.why}
                </p>
              </>
            ),
          }))}
        />
      </Row>

      <Row title="Two choices to make early">
        <div className="pg-two">
          {CHOICES.map((c) => (
            <div key={c.title}>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </div>
          ))}
        </div>
      </Row>

      <Row title="What each test needs on top">
        <ul className="space-y-7">
          {EXTRA.map(({ service, needs }) => (
            <li key={service.id}>
              <h3>
                <Link href={`/services/${service.id}/`} className="pg-in">
                  {service.title}
                </Link>
              </h3>
              <p className="mt-2">{needs}</p>
            </li>
          ))}
        </ul>
      </Row>

      <Row title="What you do not need">
        <List items={NOT_NEEDED} out />
      </Row>

      <End title="Not sure about one of these?">
        <p>
          You do not have to have it all ready before we talk. We go through this list on the scoping call.{' '}
          {MODE.closingText}
        </p>
      </End>
    </>
  );
}
