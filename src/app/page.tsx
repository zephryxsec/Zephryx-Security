import Link from 'next/link';
import Cta from '@/components/Cta';
import { End, type Fact, Facts, List, Row, Steps } from '@/components/Page';
import ServiceRows, { Price } from '@/components/ServiceRows';
import { FAQ, GITHUB_URL, MODE, PROCESS, PUBLIC_WORK, RULES, getPlan } from '@/lib/site';

const REPORT_CONTENTS = [
  'A one-page summary for leadership, in plain language.',
  'Every finding with its CVSS v3.1 score and severity, the evidence, and the steps to reproduce it.',
  'A specific fix for each finding, written for your stack where I can.',
  'A detection note per finding: what your logs would show if someone used this path, and what alert would catch it.',
  'One retest of critical and high findings after you ship the fixes.',
];

const EXAMPLE_FINDING: Fact[] = [
  { label: 'Where', value: 'GET /api/orders/{id}', mono: true },
  {
    label: 'What happens',
    value:
      "Changing the order number in the request returns another customer's order, and the same missing check lets you cancel it. The server checks that you are logged in but not that the order is yours.",
  },
  {
    label: 'CVSS 3.1',
    value: '7.1 High · CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:L/A:N',
    mono: true,
  },
  {
    label: 'Impact',
    value: 'Names, addresses, and purchases of every customer are open to any account holder, and pending orders can be cancelled by anyone.',
  },
  {
    label: 'Fix',
    value:
      'Before returning an order, check on the server that it belongs to the requesting user. Do not rely on order numbers being hard to guess.',
  },
  {
    label: 'Detection',
    value:
      'Your logs show one session requesting many different order numbers in a short time. Alert when a single session reads an unusual number of distinct orders.',
  },
];

export default function Home() {
  const sheet = getPlan('web-focused');

  return (
    <>
      <section className="pg-open">
        <div>
          <h1>Penetration testing with a fixed scope and a fixed price</h1>
          <p className="pg-lede">
            I attack your web app, APIs, external network or Active Directory the way a real intruder would, with your
            written permission, and show you what to fix before someone else finds it.
          </p>
          <div className="pg-actions">
            <Cta />
            <Link href="/sample-report/" className="pg-in">
              See a sample report
            </Link>
          </div>
          <p className="mt-6 max-w-[44ch]">{MODE.heroNote}</p>
        </div>

        <div>
          <h2>Web &amp; API assessment, {sheet.name}</h2>
          <p className="mt-2">An example scope. We agree yours, and its price, before any work starts.</p>
          <div className="mt-6">
            <Facts
              rows={[
                { label: 'Covers', value: sheet.covers },
                { label: 'User roles', value: sheet.roles },
                { label: 'Method', value: 'Manual testing, not a scanner export' },
                { label: 'Delivery', value: sheet.delivery },
                { label: 'Includes', value: sheet.includes },
              ]}
            />
          </div>
          <div className="mt-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <Price price={sheet.price} />
              <p className="sv-note">{sheet.note}</p>
            </div>
            <Link href="/pricing/" className="pg-in">
              Compare scopes and prices
            </Link>
          </div>
        </div>
      </section>

      <section id="services" className="border-b border-line">
        <div className="sv-head">
          <h2>What I test</h2>
          <p>
            Four services. Each has a defined scope, so you know what you are buying and what it costs before we start.
          </p>
        </div>
        <ServiceRows heading="h3" />
        <p className="px-[var(--page-g)] py-8">
          I do not offer mobile app testing, cloud configuration reviews, social engineering, red team exercises, or
          reports formatted for regulators right now. If you need one of these, I will say so on the first call.
        </p>
      </section>

      <Row
        title="A report you can fix from"
        sub="Every engagement ends with a written report and a live call with your team. Your engineers and your leadership can both read it."
      >
        <List items={REPORT_CONTENTS} />
        <p className="mt-6">
          <Link href="/sample-report/" className="pg-in">
            Read a full sample report
          </Link>
        </p>
      </Row>

      <Row title="One finding from it" sub="Example finding from a lab application, not from a client.">
        <p className="sv-line">
          F-03
          <span className="sv-tag is-amber">
            <i />
            High
          </span>
        </p>
        <h3 className="mt-3">Any logged-in user can read other customers&apos; orders</h3>
        <div className="mt-6">
          <Facts rows={EXAMPLE_FINDING} />
        </div>
      </Row>

      <Row
        id="process"
        title="How an engagement runs"
        sub={
          <p>
            Five steps, in this order.{' '}
            <Link href="/process/" className="pg-in">
              The full process
            </Link>
          </p>
        }
      >
        <Steps items={PROCESS} />
      </Row>

      <Row title="Rules I work by">
        <div className="pg-two">
          {RULES.map((rule) => (
            <div key={rule.title}>
              <h3>{rule.title}</h3>
              <p>{rule.body}</p>
            </div>
          ))}
        </div>
      </Row>

      <Row title="Who you are hiring">
        <p>
          I am Zephryx. I run each engagement myself, so the person who scopes your test also performs it and writes the
          report. I also work on the defensive side, studying what attacks look like in logs, which is why every finding
          comes with a detection note.
        </p>
        <p>Read how I work before you decide:</p>
        <div className="mt-6">
          <Facts
            rows={[
              ...PUBLIC_WORK,
              { title: 'GitHub', href: GITHUB_URL, label: GITHUB_URL.replace('https://', ''), blurb: 'The open-source tools and projects.' },
            ].map((w) => ({
              label: w.title,
              value: (
                <>
                  <a href={w.href} target="_blank" rel="noopener noreferrer" className="pg-in">
                    {w.label}
                  </a>
                  <p className="mt-2">{w.blurb}</p>
                </>
              ),
            }))}
          />
        </div>
      </Row>

      <Row id="faq" title="Questions buyers ask" sub="Something missing? Ask it on the scoping call.">
        <div className="sv-faq">
          {FAQ.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </Row>

      <End title="Tell me what you are building and what worries you about it">
        <p>{MODE.closingText}</p>
      </End>
    </>
  );
}
