import type { Metadata } from 'next';
import Link from 'next/link';
import { End, Facts, Hero, List, Row } from '@/components/Page';
import { Price } from '@/components/ServiceRows';
import { buildMetadata } from '@/lib/metadata';
import { INCLUDED_IN_EVERY_ENGAGEMENT, MODE, NOT_INCLUDED, getService, plansFor } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Pricing',
  description:
    'Fixed prices in Indian rupees, agreed before work starts: web and API assessment from a stated starting price, plus external network, Active Directory and detection review.',
  path: '/pricing/',
});

const WEB = 'web-application-penetration-testing';
const OTHER = [
  'network-infrastructure-penetration-testing',
  'active-directory-security-assessment',
  'purple-team-detection-engineering',
] as const;

const CALL_CHECKLIST = [
  'The applications, URLs, or IP ranges you want tested.',
  'The user roles in your product, such as customer, staff, and admin.',
  'API documentation or a Postman collection, if you have one.',
  'Whether a staging copy exists.',
  'What is driving the test: a customer request, an audit, a launch, or a funding round.',
];

export default function Pricing() {
  return (
    <>
      <Hero title="Fixed prices, agreed before work starts">
        <p className="pg-lede">
          Prices are in Indian rupees and exclude GST where it applies. The figure on this page is where a scope starts.
          After the scoping call, the proposal fixes the final number, and it changes only if you change the scope in
          writing.
        </p>
      </Hero>

      <section>
        <div className="sv-head">
          <h2>{getService(WEB)?.title ?? 'Web and API assessment'}</h2>
          <p>
            Priced by how much there is to test. A screen is a distinct page or view in your application. An endpoint is
            a distinct API route.
          </p>
        </div>
        <div className="sv-plans">
          {plansFor(WEB).map((plan) => (
            <div key={plan.id}>
              <h3>{plan.name}</h3>
              <p className="mt-2">{plan.blurb}</p>
              <Price price={plan.price} />
              <p className="sv-note">{plan.note}</p>
              <Facts
                rows={[
                  { label: 'Covers', value: plan.covers },
                  { label: 'User roles', value: plan.roles },
                  { label: 'Environments', value: plan.environments },
                  { label: 'Delivery', value: plan.delivery },
                  { label: 'Includes', value: plan.includes },
                ]}
              />
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="sv-head">
          <h2>Other services</h2>
        </div>
        <ul className="sv-items">
          {OTHER.flatMap((id) => plansFor(id)).map((plan) => (
            <li key={plan.id}>
              <h3>
                <Link href={`/services/${plan.serviceId}/`}>{plan.name}</Link>
              </h3>
              <div>
                <p>{plan.blurb}</p>
                <p className="sv-note">Delivery: {plan.delivery}</p>
              </div>
              <Price price={plan.price} />
            </li>
          ))}
        </ul>
      </section>

      <Row
        title="Included in every engagement"
        sub={
          <p>
            <Link href="/sample-report/" className="pg-in">
              See what the report looks like
            </Link>
          </p>
        }
      >
        <List items={INCLUDED_IN_EVERY_ENGAGEMENT} />
      </Row>

      <Row title="Not included">
        <List items={NOT_INCLUDED} out />
      </Row>

      <Row title="How the price is set">
        <p>
          Price follows three things: the number of screens or endpoints, the number of user roles, and the number of
          environments. We count them together on the scoping call, so there is no hourly billing and no surprise invoice.
        </p>
        <p>
          If the scope changes after kickoff, we agree the change and its cost in writing before I do any extra work.
          Payment terms are written into the proposal before you sign.
        </p>
      </Row>

      <Row title="Bring this to the scoping call">
        <List items={CALL_CHECKLIST} />
      </Row>

      <End title="Not sure which scope fits? Describe what you have and I will tell you">
        <p>{MODE.closingText}</p>
      </End>
    </>
  );
}
