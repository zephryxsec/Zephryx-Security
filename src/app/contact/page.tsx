import type { Metadata } from 'next';
import Link from 'next/link';
import { ENGAGEMENT, MODE } from '@/lib/site';
import { Hero, Mail, Row } from '@/components/Page';
import QuoteForm from '@/components/QuoteForm';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: MODE.contactTitle,
  description: ENGAGEMENT.accepting
    ? `Ask for a free scoping call for a penetration test. Replies within ${ENGAGEMENT.replyWithin}, followed by a written proposal with a fixed scope and price.`
    : 'New engagements are paused. Join the waitlist and get one email when scheduling opens.',
  path: '/contact/',
});

const NEXT_STEPS = [
  `I read your request and reply within ${ENGAGEMENT.replyWithin}.`,
  'We hold a scoping call. It is free.',
  'You receive a written proposal with a fixed scope and price.',
  'Nothing starts until the proposal, the rules of engagement, and the NDA are signed.',
];

export default function Contact() {
  return (
    <>
      <Hero title={MODE.contactTitle}>
        <p className="pg-lede">{MODE.contactDescription}</p>
      </Hero>

      <Row title={ENGAGEMENT.accepting ? 'Your request' : 'Your details'}>
        <QuoteForm />
      </Row>

      <Row title="Good to know">
        <div className="pg-two">
          {ENGAGEMENT.accepting ? (
            <div>
              <h3>What happens next</h3>
              <ol className="sv-steps mt-3 text-[17px] text-ink-dim">
                {NEXT_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          ) : (
            <div>
              <h3>What the waitlist means</h3>
              <p>
                I am not taking new engagements right now. When scheduling opens, people on the waitlist hear first, with
                the prices and slots available at that time.
              </p>
            </div>
          )}
          <div>
            <h3>Before you send</h3>
            <p>
              Request testing only for systems you own or are authorised to test. I ask for written authorisation from
              the system owner before any work starts.
            </p>
          </div>
          <div>
            <h3>Prefer email?</h3>
            <p>
              Write to <Mail /> with the same details. See{' '}
              <Link href="/pricing/" className="pg-in">
                pricing
              </Link>{' '}
              for what each scope costs.
            </p>
          </div>
        </div>
      </Row>
    </>
  );
}
