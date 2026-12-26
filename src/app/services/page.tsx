import type { Metadata } from 'next';
import Link from 'next/link';
import { End, Hero } from '@/components/Page';
import ServiceRows from '@/components/ServiceRows';
import { buildMetadata } from '@/lib/metadata';
import { MODE } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Services',
  description:
    'Four penetration testing services with a defined scope and a stated starting price: web and API assessment, external network and attack surface, Active Directory, and detection review.',
  path: '/services/',
});

export default function Services() {
  return (
    <>
      <Hero title="Four services, tested properly">
        <p className="pg-lede">
          Each service has a defined scope and a starting price, so you know what you are buying before we start; the
          proposal after the scoping call fixes the final number. See{' '}
          <Link href="/pricing/" className="pg-in">
            pricing
          </Link>{' '}
          for the plans.
        </p>
      </Hero>
      <ServiceRows heading="h2" />
      <End title="Need something that isn&rsquo;t a clean match?">
        <p>Say so when you write. {MODE.closingText}</p>
      </End>
    </>
  );
}
