import type { Metadata } from 'next';
import { End, Facts, Hero, Row } from '@/components/Page';
import { PUBLIC_WORK, SITE, SOCIALS } from '@/lib/site';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'About',
  description:
    'Zephryx Security is run by the person behind zephryx.in, a SOC analyst with a passion for penetration testing — public writeups, free tools and alert rules as proof of work before you ever get on a call.',
  path: '/about/',
});

export default function About() {
  return (
    <>
      <Hero title="Who does the testing">
        <p className="pg-lede">
          {SITE.name} is run by the same person behind{' '}
          <a href={SITE.parentUrl} target="_blank" rel="noopener noreferrer" className="pg-in">
            zephryx.in
          </a>
          . I work as a SOC analyst, and penetration testing is my passion: it&apos;s what I like to do outside the job.
        </p>
      </Hero>

      <Row title="One person, start to finish">
        <p>
          The SOC shows me what attacks look like from the defender&apos;s side. The testing shows me how they get in. I
          publish how it is done: step-by-step writeups, free open-source tools, and the alert rules (Sigma) that come
          out of the research.
        </p>
        <p>
          There is no bench of junior analysts. The person who scopes the engagement on the call is the person who runs
          the testing and writes the report. That&apos;s a deliberate trade: it caps how many engagements run at once,
          and it means the report in your inbox was written by someone who was actually there for every finding in it.
        </p>
      </Row>

      <Row title="Where the work is public">
        <p>
          Most firms ask you to trust a sales page and a logo wall. Here, the actual method (how one stolen staff account
          in a Windows network gets chained up to full admin control, how an alert rule is tested before it ships) is
          published and reviewable before you ever get on a scoping call.
        </p>
        <div className="mt-7">
          <Facts
            rows={PUBLIC_WORK.map((w) => ({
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

      <Row
        title="Verify the work"
        sub="No client logos here, on purpose. These are the profiles where the research, tooling and detection rules can be checked."
      >
        <Facts
          rows={SOCIALS.map((s) => ({
            label: s.label,
            value: (
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="pg-in">
                {s.handle}
              </a>
            ),
          }))}
        />
      </Row>

      <End title="Not sure it fits?">
        <p>Ask about scope, timeline, or whether a service on this site is even the right one.</p>
      </End>
    </>
  );
}
