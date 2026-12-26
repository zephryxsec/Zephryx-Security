import Link from 'next/link';
import { SERVICES, type Price as PriceValue, priceFigure, startingPrice } from '@/lib/site';

export function Price({ price }: { price: PriceValue }) {
  return (
    <p className="sv-price">
      <small>{price.kind === 'from' ? 'From' : 'Price'}</small>
      {priceFigure(price)}
    </p>
  );
}

/** Every service with its scope and starting price. */
export default function ServiceRows({ heading: H }: { heading: 'h2' | 'h3' }) {
  return (
    <ul className="sv-items">
      {SERVICES.map((s) => (
        <li key={s.id}>
          <div>
            <H>
              <Link href={`/services/${s.id}/`}>{s.title}</Link>
            </H>
            <p>{s.scopeLine}</p>
          </div>
          <p>{s.summary}</p>
          <Price price={startingPrice(s.id)} />
        </li>
      ))}
    </ul>
  );
}
