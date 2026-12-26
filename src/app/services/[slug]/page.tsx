import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { End, Facts, Hero, List, Row } from '@/components/Page';
import { Price } from '@/components/ServiceRows';
import { getService, plansFor, SERVICES } from '@/lib/site';
import { buildMetadata } from '@/lib/metadata';

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return buildMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.id}/`,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <Hero title={service.title} service={service.id}>
        <p className="pg-lede">{service.tagline}</p>
        <p className="mt-7">
          <Link href="/services/" className="pg-in">
            All services
          </Link>
        </p>
      </Hero>

      <Row title="What this is">
        <p>{service.summary}</p>
        <p>{service.description}</p>
      </Row>

      <Row title="Scope and price">
        <div className="space-y-12">
          {plansFor(service.id).map((plan) => (
            <div key={plan.id}>
              <h3>{plan.name}</h3>
              <div className="mt-5">
                <Facts
                  rows={[
                    { label: 'Covers', value: plan.covers },
                    { label: 'Delivery', value: plan.delivery },
                    {
                      label: 'Price',
                      value: (
                        <>
                          <Price price={plan.price} />
                          <span className="font-mono text-[15px] text-ink-dim">{plan.note}</span>
                        </>
                      ),
                    },
                  ]}
                />
              </div>
            </div>
          ))}
        </div>
      </Row>

      <Row title="What I test">
        <List items={service.inScope} />
      </Row>

      <Row
        title="What you get"
        sub={
          service.sample ? (
            <p>
              <Link href={service.sample.href} className="pg-in">
                {service.sample.label}
              </Link>
            </p>
          ) : (
            <p>
              <Link href="/sample-report/" className="pg-in">
                Read a sample report
              </Link>
            </p>
          )
        }
      >
        <List items={service.deliverables} />
      </Row>

      <Row title="Who it is for">
        <List items={service.idealFor} />
      </Row>

      <End title={`Scope ${service.short}`}>
        <p>
          Every engagement starts with a scoping call. The scope and the final price are fixed in a written proposal
          before any work begins.
        </p>
      </End>
    </>
  );
}
