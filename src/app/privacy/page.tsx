import type { Metadata } from 'next';
import Link from 'next/link';
import { PRIVACY_NOTICE_VERSION } from '@/lib/site';
import { Hero, Mail, Row } from '@/components/Page';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy',
  description:
    'What happens to the information you submit through the scoping request and waitlist forms: what is collected, who handles it, and how to withdraw or delete it.',
  path: '/privacy/',
});

export default function Privacy() {
  return (
    <>
      <Hero title="What happens to your data" />

      <Row title="In short">
        <p>
          This site does not use tracking cookies. It counts page views itself: for each page opened, it records the page, the
          hostname of the site you came from, and your country as worked out by Cloudflare, which
          hosts the site. Those counts do not include your IP address or browser details, and
          they skip visits from browsers that send Do Not Track or Global Privacy Control. Apart
          from that and the script described below, the only thing it collects is what you submit through the form on the{' '}
          <Link href="/contact/" className="pg-in">
            contact page
          </Link>
          : a scoping request when new engagements are open, or a waitlist signup when they are
          paused.
        </p>
        <p>
          <strong className="font-semibold text-ink">Cloudflare&apos;s analytics script:</strong>{' '}
          Cloudflare also adds its own script to these pages, unless your browser blocks it. It
          measures how fast pages load, and shows me which pages are opened, the page you came
          from, and your country, browser, operating system and type of device. Cloudflare says
          the script stores nothing in your browser, and that it receives your IP address with the
          request but does not keep it. The Do Not Track and Global Privacy Control skip above
          covers my own count, not this script.
        </p>
      </Row>

        <Row title="What&apos;s collected">
          <p>
            <strong className="font-semibold text-ink">Scoping request:</strong> your name, work email,
            company and website (optional), what you want tested, roughly how big it is, where
            testing would run, when you need results, anything you add in the notes field, your
            confirmation that you are authorised to approve testing the system, and a record of your
            consent (the time, and the version of this notice).
          </p>
          <p>
            <strong className="font-semibold text-ink">Waitlist:</strong> your email, your name
            (optional), what you would want tested, and the same consent record.
          </p>
          <p>
            Your IP address is used to limit how many times one address can submit a form. It is held
            for about an hour for that purpose, and for a scoping request it is also included in the
            notification email sent to me. It is not saved with your request or your waitlist entry.
          </p>
        </Row>

        <Row title="Why it&apos;s collected">
          <p>
            A scoping request is used to reply to you and scope a possible engagement. A waitlist
            entry is used for one email when scheduling opens. You consent to this by ticking the box
            on the form, and you can withdraw that consent at any time (see below). Nothing you
            submit is sold, or used for marketing you didn&apos;t ask for.
          </p>
        </Row>

        <Row title="Who handles it">
          <p>
            The site and its storage run on Cloudflare. Cloudflare also answers a DNS lookup for the
            domain part of your email address, which is how the form catches typos. For a scoping
            request, the notification email that reaches me is delivered through Resend, so it passes
            through them. A waitlist signup is stored on Cloudflare only; no email is sent at signup.
          </p>
        </Row>

        <Row title="Where it&apos;s stored">
          <p>
            Submissions are stored to answer your request and are not retained beyond what&apos;s
            needed to do that. If an engagement moves forward, the details you shared become part of
            that engagement&apos;s records, governed by the NDA and scope agreement signed at that
            point — not by this page.
          </p>
        </Row>

        <Row title="Withdrawing consent and deleting your data">
          <p>
            Email <Mail /> and ask — to come off the waitlist, to withdraw a scoping request, or to
            have what you submitted deleted. This is a one-person operation, so that request goes
            straight to the person who can act on it, not a support queue.
          </p>
        </Row>

        <p className="sv-note px-[var(--page-g)] py-8">Notice version: {PRIVACY_NOTICE_VERSION}</p>
    </>
  );
}
